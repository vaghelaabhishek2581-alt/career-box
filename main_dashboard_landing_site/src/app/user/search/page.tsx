"use client";

import { useState, useEffect, Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { SearchHeader } from "@/components/search/SearchHeader";
import { SearchSidebar } from "@/components/search/SearchSidebar";
import { SuggestionsPanel } from "@/components/search/SuggestionsPanel";
import { InitialSearchResults } from "@/components/search/InitialSearchResults";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  CollegeCard,
  CourseCard,
  CompanyCard,
  ExamCard,
  JobCard,
  PeopleCard,
  EventCard,
  ProductCard,
  ServiceCard,
} from "@/components/search/cards";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { getSearch } from "@/store/slices/searchSlice";
import { SearchCategory, SearchResult } from "@/types/search";

/** UI <-> API type mapping helpers */
const toApiType = (ui: SearchCategory | "all"): string =>
  ui === "all" ? "all" : ui.endsWith("s") ? ui.slice(0, -1) : ui;

const toUiCategory = (apiType: string): SearchCategory =>
  (apiType + "s") as SearchCategory; // course -> courses

/** guard to avoid SSR/CSR mismatch */
function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}

export default function SearchPage() {
  const searchParams = useSearchParams();
  const hydrated = useHydrated();
  const dispatch = useAppDispatch();

  const query = searchParams.get("q") || "";
  const urlCategory = (searchParams.get("category") || "all") as
    | SearchCategory
    | "all";

  const selectSearch: any = useAppSelector(
    (state) => state.search.searchResult
  );
  const status: "idle" | "loading" | "succeeded" | "failed" = useAppSelector(
    (s: any) => s.search.status
  );

  /** local ui state */
  const [activeCategory, setActiveCategory] =
    useState<SearchCategory>("colleges");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [exactMatchesFlat, setExactMatchesFlat] = useState<SearchResult[]>([]);
  const [isInitialSearch, setIsInitialSearch] = useState(true);
  const [showSaved, setShowSaved] = useState(false);
  const [searchKey, setSearchKey] = useState(0);

  /** filters */
  const [selectedFilters, setSelectedFilters] = useState<
    Record<string, string>
  >({});

  /** Fire initial search & whenever query/category/filters change */
  useEffect(() => {
    if (!hydrated || !query) return;
    const payload: any = {
      category: toApiType(urlCategory === "all" ? activeCategory : urlCategory),
      search: query,
      // send only non-empty filters
      filters: Object.fromEntries(
        Object.entries(selectedFilters).filter(([, v]) => v && v.length > 0)
      ),
    };
    dispatch(getSearch(payload));
    setIsInitialSearch(true);
    setSearchKey((k) => k + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, query, urlCategory, selectedFilters]);

  /** Keep UI category sane */
  useEffect(() => {
    if (!hydrated) return;
    if (urlCategory !== "all") setActiveCategory(urlCategory as SearchCategory);
    else setActiveCategory("colleges");
  }, [hydrated, urlCategory]);

  /** Derive related & exact matches from API result */
  useEffect(() => {
    if (!hydrated) return;
    const apiType = toApiType(activeCategory);
    const relatedForActive =
      selectSearch?.relatedMatch?.find((g: any) => g.type === apiType)?.data ||
      [];
    setSearchResults(relatedForActive);

    const flat =
      selectSearch?.exactMatch
        ?.flatMap((g: any) =>
          Array.isArray(g?.data)
            ? g.data.map((x: any) => ({ ...x, type: x.type }))
            : []
        )
        .filter(Boolean) || [];
    setExactMatchesFlat(flat);
  }, [hydrated, selectSearch, activeCategory]);

  /** handle category change from header or initial tiles */
  const handleStringCategoryChange = (cat: string) => {
    const ui = cat as SearchCategory;
    setActiveCategory(ui);
    setIsInitialSearch(false);

    // When user switches category, clear filters (category-specific)
    setSelectedFilters({});
    // Trigger a new query immediately with the category change
    if (!hydrated) return;
    const payload: any = {
      category: toApiType(ui),
      search: query,
      filters: {},
    };
    dispatch(getSearch(payload));
  };

  /** filter change from header */
  const handleFilterChange = (key: string, value: string) => {
    setIsInitialSearch(false);
    setSelectedFilters((prev) => ({ ...prev, [key]: value }));
  };

  const filtersFromApi: Record<string, { value: string; label: string }[]> =
    useMemo(() => selectSearch?.filters || {}, [selectSearch]);

  const renderSearchResult = (result: SearchResult) => {
    switch (result.type) {
      case "college":
        return <CollegeCard key={result.id} college={result} />;
      case "course":
        return <CourseCard key={result.id} course={result} />;
      case "company":
        return <CompanyCard key={result.id} company={result} />;
      case "exam":
        return <ExamCard key={result.id} exam={result} />;
      case "job":
        return <JobCard key={result.id} job={result} />;
      case "people":
        return <PeopleCard key={result.id} people={result} />;
      case "event":
        return <EventCard key={result.id} event={result} />;
      case "product":
        return <ProductCard key={result.id} product={result} />;
      case "service":
        return <ServiceCard key={result.id} service={result} />;
      default:
        return null;
    }
  };

  const visibleResults = (
    showSaved ? searchResults.filter((r: any) => r.saved) : searchResults
  ) as SearchResult[];
  /** avoid SSR/CSR mismatch entirely */
  if (!hydrated) return null;
  const results = {
    exactMatch: selectSearch?.exactMatch || [],
    colleges:
      selectSearch?.relatedMatch
        ?.find((x: any) => x.type === "college")
        ?.data?.slice(0, 5) || [],
    courses:
      selectSearch?.relatedMatch
        ?.find((x: any) => x.type === "course")
        ?.data?.slice(0, 5) || [],
    services:
      selectSearch?.relatedMatch
        ?.find((x: any) => x.type === "service")
        ?.data?.slice(0, 5) || [],
  };

  const exactFlat =
    results?.exactMatch?.flatMap((g: { data: any[] }) =>
      Array.isArray(g?.data) ? g.data.map((x) => ({ ...x })) : []
    ) || [];
  const filteredExact = showSaved
    ? exactFlat.filter((x: { saved: any }) => x.saved)
    : exactFlat;

  return (
    <Suspense fallback={<p>Loading feed...</p>}>
      <div className="min-h-screen font-inter antialiased">
        <SearchHeader
          key={searchKey}
          onCategoryChange={handleStringCategoryChange}
          activeCategory={activeCategory}
          filters={filtersFromApi}
          selectedFilters={selectedFilters}
          onFilterChange={handleFilterChange}
        />

        <main className="mx-auto px-6">
          <div className="flex gap-6 py-6">
            <div className="flex-shrink-0">
              <div
                className="sticky top-[100px]"
                style={{ position: "-webkit-sticky" }}
              >
                <SearchSidebar
                  handleFilter={(label: string) => {
                    // Sidebar tiles call with “Colleges”, “Courses”, etc.
                    const lower = label.trim().toLowerCase();
                    const uiCat = (
                      lower.endsWith("s") ? lower : `${lower}s`
                    ) as SearchCategory;
                    handleStringCategoryChange(uiCat);
                  }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              <div className="mb-5">
                <div className="flex items-center justify-between">
                  <h1 className="text-2xl font-medium text-gray-900 dark:text-white">
                    Search Results{" "}
                    {query ? `for "${query}"` : `in ${activeCategory}`}
                  </h1>
                  <div className="flex items-center gap-2">
                    <Button
                      variant={!showSaved ? "default" : "outline"}
                      size="sm"
                      className={
                        !showSaved
                          ? "bg-blue-600 dark:bg-blue-500 rounded-full hover:bg-blue-700 dark:hover:bg-blue-600"
                          : "hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-600 dark:hover:border-blue-400"
                      }
                      onClick={() => setShowSaved(false)}
                    >
                      All
                    </Button>
                    <Button
                      variant={showSaved ? "default" : "outline"}
                      size="sm"
                      className={
                        showSaved
                          ? "bg-blue-600 dark:bg-blue-500 rounded-full hover:bg-blue-700 dark:hover:bg-blue-600"
                          : "hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-600 dark:hover:border-blue-400"
                      }
                      onClick={() => setShowSaved(true)}
                    >
                      Saved
                    </Button>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-gray-500 dark:text-gray-400 mt-2">
                  <Badge
                    variant="secondary"
                    className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded-full px-3 py-1"
                  >
                    {status === "loading"
                      ? "Loading..."
                      : `${filteredExact.length} Results`}
                  </Badge>
                </div>
              </div>

              {/* Initial view shows “exact + related peeks” */}
              {isInitialSearch && query ? (
                <InitialSearchResults
                  query={query}
                  results={results}
                  onCategorySelect={handleStringCategoryChange}
                  showSaved={showSaved}
                />
              ) : (
                <>
                  <Card className="p-4 mb-5 rounded-full border-0 shadow-sm bg-white dark:bg-gray-800">
                    <div className="flex items-center gap-3">
                      <Badge
                        variant="outline"
                        className="rounded-full px-4 py-1.5 border-blue-600 dark:border-blue-500 text-blue-600 dark:text-blue-400 hover:bg-blue-600 dark:hover:bg-blue-500 hover:text-white dark:hover:text-white cursor-pointer transition-colors"
                      >
                        All Results
                      </Badge>
                    </div>
                  </Card>

                  <div className="space-y-5">
                    {(showSaved
                      ? exactMatchesFlat.filter((r: any) => r.saved)
                      : exactMatchesFlat
                    ).map((r) => (
                      <div key={`exact-${r.type}-${r.id}`}>
                        {renderSearchResult(r)}
                      </div>
                    ))}

                    {visibleResults.map((r) => renderSearchResult(r))}
                  </div>

                  {visibleResults.length > 0 && (
                    <div className="flex justify-center mt-6">
                      <Button
                        variant="outline"
                        className="rounded-full px-8 py-6 text-blue-600 dark:text-blue-400 border-blue-600 dark:border-blue-400 hover:bg-blue-600 dark:hover:bg-blue-500 hover:text-white dark:hover:text-white transition-colors"
                        // TODO: wire real pagination when API supports it
                      >
                        Load More Results
                      </Button>
                    </div>
                  )}
                </>
              )}
            </div>

            <div className="flex-shrink-0">
              <div
                className="sticky top-10"
                style={{ position: "-webkit-sticky" }}
              >
                <SuggestionsPanel />
              </div>
            </div>
          </div>
        </main>
      </div>
    </Suspense>
  );
}
