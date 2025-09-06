"use client";

import React, { useState } from "react";
import { Button } from "@/types/business";

export default function Buttons() {
  const [buttons, setButtons] = useState<Button[]>([
    { id: "1", text: "", url: "" },
  ]);

  const handleButtonChange = (
    id: string,
    field: "text" | "url",
    value: string
  ) => {
    setButtons((prev) =>
      prev.map((b) => (b.id === id ? { ...b, [field]: value } : b))
    );
  };

  const addButton = () => {
    if (buttons.length < 5) {
      const newId = String(Date.now()); // Use timestamp for unique ID
      setButtons((prev) => [...prev, { id: newId, text: "", url: "" }]);
    }
  };

  const removeButton = (id: string) => {
    setButtons((prev) => prev.filter((b) => b.id !== id));
  };

  // Filter buttons that have both text and URL for preview
  const previewButtons = buttons.filter((button) => button.text && button.url);

  return (
    <div className="space-y-8">
      <form className="space-y-6">
        {/* Button Management */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-6">
            Call-to-Action Buttons
          </h2>
          <div className="space-y-6">
            {buttons.map((button, index) => (
              <div key={button.id} className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="block text-sm font-medium text-gray-700">
                    Button {index + 1}
                    <span className="text-red-500 ml-1">*</span>
                  </label>
                  {buttons.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeButton(button.id)}
                      className="text-sm text-red-600 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    >
                      Remove Button
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      value={button.text}
                      onChange={(e) =>
                        handleButtonChange(button.id, "text", e.target.value)
                      }
                      className="block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
                      placeholder="Enter button text"
                    />
                    <p className="mt-1 text-xs text-gray-500">
                      Example: Apply Now, Learn More
                    </p>
                  </div>
                  <div>
                    <input
                      type="url"
                      value={button.url}
                      onChange={(e) =>
                        handleButtonChange(button.id, "url", e.target.value)
                      }
                      className="block w-full rounded-lg border border-gray-300 px-4 py-3 bg-white text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 ease-in-out sm:text-sm"
                      placeholder="Enter button URL"
                    />
                    <p className="mt-1 text-xs text-gray-500">
                      Example: https://example.com/apply
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {buttons.length < 5 && (
              <button
                type="button"
                onClick={addButton}
                className="mt-4 inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <svg
                  className="-ml-1 mr-2 h-5 w-5 text-gray-500"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
                    clipRule="evenodd"
                  />
                </svg>
                Add Another Button
              </button>
            )}
          </div>
        </div>

        {/* Buttons Preview */}
        {previewButtons.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-6">Preview</h2>
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex flex-wrap gap-4">
                {previewButtons.map((button) => (
                  <a
                    key={`preview-${button.id}`}
                    href={button.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
                  >
                    {button.text}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-4">
          <button
            type="button"
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-300"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
