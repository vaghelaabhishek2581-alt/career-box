import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface SearchResultsProps {
  results: any[]
  onCategorySelect: (category: string) => void
}

export function SearchResults({ results, onCategorySelect }: SearchResultsProps) {
  return (
    <div className="space-y-6">
      {/* Category Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-medium text-gray-900 dark:text-white">
          Search Results
        </h2>
        <Button 
          variant="ghost" 
          className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
          onClick={() => onCategorySelect('all')}
        >
          View All Results <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>

      {/* Results Grid */}
      <div className="grid gap-6">
        {results.map((result) => (
          <Card 
            key={result.id} 
            className="p-6 bg-white dark:bg-gray-800 shadow-lg rounded-3xl hover:shadow-xl transition-shadow"
          >
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0">
                <img 
                  src={result.image} 
                  alt={result.title} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">
                      {result.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      {result.type === 'college' ? result.location : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400">
                      {result.rating} ★
                    </Badge>
                    {result.featured && (
                      <Badge className="bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400">
                        Featured
                      </Badge>
                    )}
                  </div>
                </div>
                
                {result.type === 'college' && (
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">Courses</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{result.coursesCount} Available</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">Total Fees</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{result.fees}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">Avg Package</p>
                      <p className="text-sm text-green-600 dark:text-green-400">{result.averagePackage}</p>
                    </div>
                  </div>
                )}
                
                <div className="mt-4 flex items-center gap-3">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    Apply Now
                  </Button>
                  <Button variant="outline" className="text-blue-600 border-blue-200 hover:bg-blue-50 dark:border-blue-800 dark:hover:bg-blue-900/20">
                    View Details
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
