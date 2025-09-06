/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState, useEffect } from "react";
import { Dialog } from "@headlessui/react";
import { XMarkIcon, PlusIcon } from "@heroicons/react/24/outline";
import { Cutoff } from "@/types/course";

// interface CutoffsModalProps {
//   isOpen: boolean;
//   onClose: () => void;
//   onUpdateCutoffs: (courseId: string, cutoffs: Cutoff[]) => void;
//   course: Course;
// }

export default function CutoffsModal({
  isOpen,
  onClose,
  onUpdateCutoffs,
  course,
}: any) {
  // CutoffsModalProps

  const [cutoffs, setCutoffs] = useState<Cutoff[]>(course?.cutoffs || []);

  useEffect(() => {
    setCutoffs(course.cutoffs || []);
  }, [course]);

  const handleAddCutoff = () => {
    const currentYear = new Date().getFullYear().toString();
    const newCutoff: Cutoff = {
      year: currentYear,
      round: "1",
      general: "",
      obc: "",
      sc: "",
      st: "",
      ews: "",
      pwd: "",
      updatedAt: new Date().toISOString(),
    };
    setCutoffs([...cutoffs, newCutoff]);
  };

  const handleRemoveCutoff = (index: number) => {
    setCutoffs(cutoffs.filter((_, i) => i !== index));
  };

  const handleUpdateCutoff = (
    index: number,
    field: keyof Cutoff,
    value: string
  ) => {
    setCutoffs(
      cutoffs.map((cutoff, i) =>
        i === index ? { ...cutoff, [field]: value } : cutoff
      )
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateCutoffs(course.id, cutoffs);
    onClose();
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      {/* The backdrop */}
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />

      {/* Full-screen container */}
      <div className="fixed inset-0 flex items-start justify-center p-4 overflow-y-auto">
        <Dialog.Panel className="mx-auto max-w-4xl w-full bg-white rounded-xl shadow-lg mt-24 mb-24">
          <div className="sticky top-0 bg-white px-6 py-4 border-b border-gray-200 rounded-t-xl">
            <div className="flex items-center justify-between">
              <Dialog.Title className="text-lg font-semibold text-gray-900">
                Manage Cutoffs - {course.courseName}
              </Dialog.Title>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-500"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="max-h-[calc(100vh-12rem)] overflow-y-auto">
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Add Cutoff Button */}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleAddCutoff}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 flex items-center gap-2"
                >
                  <PlusIcon className="w-4 h-4" />
                  Add Cutoff
                </button>
              </div>

              {/* Cutoffs List */}
              <div className="space-y-4">
                {cutoffs.map((cutoff, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-9 gap-4 p-4 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Year
                      </label>
                      <input
                        type="number"
                        value={cutoff.year}
                        onChange={(e) =>
                          handleUpdateCutoff(index, "year", e.target.value)
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Round
                      </label>
                      <input
                        type="number"
                        value={cutoff.round}
                        onChange={(e) =>
                          handleUpdateCutoff(index, "round", e.target.value)
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        General
                      </label>
                      <input
                        type="text"
                        value={cutoff.general}
                        onChange={(e) =>
                          handleUpdateCutoff(index, "general", e.target.value)
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., 98.5"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        OBC
                      </label>
                      <input
                        type="text"
                        value={cutoff.obc}
                        onChange={(e) =>
                          handleUpdateCutoff(index, "obc", e.target.value)
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., 97.5"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        SC
                      </label>
                      <input
                        type="text"
                        value={cutoff.sc}
                        onChange={(e) =>
                          handleUpdateCutoff(index, "sc", e.target.value)
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., 96.5"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        ST
                      </label>
                      <input
                        type="text"
                        value={cutoff.st}
                        onChange={(e) =>
                          handleUpdateCutoff(index, "st", e.target.value)
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., 95.5"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        EWS
                      </label>
                      <input
                        type="text"
                        value={cutoff.ews}
                        onChange={(e) =>
                          handleUpdateCutoff(index, "ews", e.target.value)
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., 94.5"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        PWD
                      </label>
                      <input
                        type="text"
                        value={cutoff.pwd}
                        onChange={(e) =>
                          handleUpdateCutoff(index, "pwd", e.target.value)
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., 93.5"
                        required
                      />
                    </div>
                    <div className="flex items-end">
                      <button
                        type="button"
                        onClick={() => handleRemoveCutoff(index)}
                        className="px-3 py-2 text-red-600 hover:text-red-800"
                      >
                        <XMarkIcon className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}

                {cutoffs.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    No cutoffs added yet. Click &quot;Add Cutoff&quot; to add
                    one.
                  </div>
                )}
              </div>

              {/* Form Actions */}
              <div className="sticky bottom-0 bg-white flex justify-end gap-4 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Save Cutoffs
                </button>
              </div>
            </form>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
