/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useState } from "react";
import { Dialog } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useAppSelector, useAppDispatch } from "@/store/store";
import {
  createOrUpdateOrganizationCourse,
  getOrganizationCourses,
} from "@/store/slices/organizationCourseSlice";

interface CourseFormModalProps {
  isOpen: boolean;
  initialCourse: any | undefined;
  onClose: () => void;
}

export default function CourseFormModal({
  isOpen,
  initialCourse,
  onClose,
}: CourseFormModalProps) {
  console.log(initialCourse);
  const coursesList = useAppSelector(
    (state) => state.organizationCourse.courses
  );
  const examList = useAppSelector((state) => state.organizationCourse.exams);
  const studyModes = ["Online", "Offline", "Hybrid"];
  const [selectedCourseId, setSelectedCourseId] = useState("");
  const [specializationInput, setSpecializationInput] = useState("");
  const [specializations, setSpecializations] = useState<string[]>([]);
  const [streamInput, setStreamInput] = useState("");
  const [streams, setStreams] = useState<string[]>([]);
  const [duration, setDuration] = useState<number>(0);
  const [feesAmount, setFeesAmount] = useState<number>(0);
  const [feesDuration, setFeesDuration] = useState("");
  const [studyMode, setStudyMode] = useState("");
  const [highestPackageAmount, setHighestPackageAmount] = useState<number>(0);
  const [totalSeats, setTotalSeats] = useState<number>(0);
  const [managementQuota, setManagementQuota] = useState<number>(0);
  const [selectedExamId, setSelectedExamId] = useState("");
  const [selectedExamIds, setSelectedExamIds] = useState<string[]>([]);

  const dispatch = useAppDispatch();
  const eligibilityOptions = [
    "10th",
    "12th",
    "10th+2",
    "diploma",
    "under graduate",
    "post graduate",
    "certificate",
  ];

  const [eligibilityRequirements, setEligibilityRequirements] = useState<
    string[]
  >([]);

  const resetForm = () => {
    setSelectedCourseId("");
    setSpecializationInput("");
    setSpecializations([]);
    setStreamInput("");
    setStreams([]);
    setDuration(0);
    setFeesAmount(0);
    setFeesDuration("");
    setStudyMode("");
    setHighestPackageAmount(0);
    setTotalSeats(0);
    setManagementQuota(0);
    setSelectedExamId("");
    setSelectedExamIds([]);
    setEligibilityRequirements([]);
  };

  const handleAddItem = (
    input: string,
    list: string[],
    setter: any,
    valueSetter: any
  ) => {
    if (input.trim() && !list.includes(input.trim())) {
      setter([...list, input.trim()]);
    }
    valueSetter("");
  };

  const handleRemoveItem = (index: number, setter: any, list: string[]) => {
    setter(list.filter((_, i) => i !== index));
  };

  const handleAddExam = () => {
    if (selectedExamId && !selectedExamIds.includes(selectedExamId)) {
      setSelectedExamIds((prev) => [...prev, selectedExamId]);
    }
    setSelectedExamId("");
  };

  const handleRemoveExam = (index: number) => {
    setSelectedExamIds((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      _id: initialCourse?._id,
      courseId: selectedCourseId,
      specializations,
      applicableStreams: streams,
      duration,
      feesAmount,
      feesDuration,
      studyMode,
      highestPackageAmount,
      totalSeats,
      managementQuota,
      examsAccepted: selectedExamIds,
      eligibilityRequirements, // now a simple string array
    } as any;

    await dispatch(createOrUpdateOrganizationCourse(payload));
    dispatch(getOrganizationCourses({}));
    onClose();
    resetForm();
  };
  useEffect(() => {
    if (isOpen && initialCourse) {
      setSelectedCourseId(initialCourse.courseId._id || "");
      setSpecializations(initialCourse.specializations || []);
      setStreams(initialCourse.applicableStreams || []);
      setDuration(initialCourse.duration || 0);
      setFeesAmount(initialCourse.feesAmount || 0);
      setFeesDuration(initialCourse.feesDuration || "");
      setStudyMode(initialCourse.studyMode || "");
      setHighestPackageAmount(initialCourse.highestPackageAmount || 0);
      setTotalSeats(initialCourse.totalSeats || 0);
      setManagementQuota(initialCourse.managementQuota || 0);
      setSelectedExamIds(
        initialCourse?.examsAccepted?.map((exam: any) => exam?._id) || []
      );
      setEligibilityRequirements(initialCourse.eligibilityRequirements || []);
    } else if (!isOpen) {
      resetForm(); // Reset form when modal is closed
    }
  }, [isOpen, initialCourse, dispatch]);
  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50 ">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
      <div className="fixed inset-0 flex items-start justify-center p-4 overflow-y-auto">
        <Dialog.Panel className="mx-auto max-w-2xl w-full bg-white rounded-xl shadow-lg mt-24 mb-24 p-6">
          <div className="flex justify-between items-center mb-4">
            <Dialog.Title className="text-lg font-semibold ">
              Add Organization Course
            </Dialog.Title>
            <button onClick={onClose}>
              <XMarkIcon className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 font-medium">Course</label>
                <select
                  value={selectedCourseId}
                  onChange={(e) => setSelectedCourseId(e.target.value)}
                  className="w-full border p-2 rounded"
                  required
                >
                  <option value="">Select a course</option>
                  {coursesList.map((course) => (
                    <option key={course._id} value={course._id}>
                      {course.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block mb-1 font-medium">
                  Course Duration (in years)
                </label>
                <input
                  type="number"
                  className="w-full border p-2 rounded"
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                />
              </div>
            </div>

            {[
              {
                label: "Specializations",
                input: specializationInput,
                setInput: setSpecializationInput,
                list: specializations,
                setList: setSpecializations,
              },
              {
                label: "Applicable Streams",
                input: streamInput,
                setInput: setStreamInput,
                list: streams,
                setList: setStreams,
              },
            ].map(({ label, input, setInput, list, setList }) => (
              <div key={label}>
                <label className="block mb-1 font-medium">{label}</label>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) =>
                    e.key === "Enter" &&
                    (e.preventDefault(),
                    handleAddItem(input, list, setList, setInput))
                  }
                  className="w-full border p-2 rounded"
                  placeholder="Press Enter to add"
                />
                <div className="flex flex-wrap gap-2 mt-2">
                  {list.map((item, i) => (
                    <span
                      key={i}
                      className="bg-gray-100 border rounded px-2 py-1 flex items-center gap-2"
                    >
                      {item}
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(i, setList, list)}
                        className="text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            ))}

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block mb-1 font-medium">Fees Frequency</label>
                <select
                  value={feesDuration}
                  onChange={(e) => setFeesDuration(e.target.value)}
                  className="w-full border p-2 rounded"
                >
                  <option value="">Select duration</option>
                  <option value="Semester">Semester</option>
                  <option value="Yearly">Yearly</option>
                  <option value="Monthly">Monthly</option>
                  <option value="Quarterly">Quarterly</option>
                </select>
              </div>
              <div>
                <label className="block mb-1 font-medium">Fees Amount</label>
                <input
                  type="number"
                  className="w-full border p-2 rounded"
                  value={feesAmount}
                  onChange={(e) => setFeesAmount(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">Mode of Study</label>
                <select
                  value={studyMode}
                  onChange={(e) => setStudyMode(e.target.value)}
                  className="w-full border p-2 rounded"
                >
                  {studyModes.map((mode) => (
                    <option key={mode} value={mode}>
                      {mode}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block mb-1 font-medium">
                Highest Package Amount
              </label>
              <input
                type="number"
                className="w-full border p-2 rounded"
                value={highestPackageAmount}
                onChange={(e) =>
                  setHighestPackageAmount(Number(e.target.value))
                }
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 font-medium">Total Seats</label>
                <input
                  type="number"
                  className="w-full border p-2 rounded"
                  value={totalSeats}
                  onChange={(e) => setTotalSeats(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">
                  Management Quota
                </label>
                <input
                  type="number"
                  className="w-full border p-2 rounded"
                  value={managementQuota}
                  onChange={(e) => {
                    const value = Number(e.target.value);
                    if (value <= totalSeats) {
                      setManagementQuota(value);
                    }
                  }}
                />
                {managementQuota > totalSeats && (
                  <p className="text-sm text-red-600 mt-1">
                    Management quota cannot exceed total seats.
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block mb-1 font-medium">Exams Accepted</label>
              <div className="flex gap-2">
                <select
                  value={selectedExamId}
                  onChange={(e) => setSelectedExamId(e.target.value)}
                  className="w-full border p-2 rounded"
                >
                  <option value="">Select an exam</option>
                  {examList.map((exam) => (
                    <option key={exam._id} value={exam._id}>
                      {exam.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleAddExam}
                  className="bg-green-600 text-white px-3 rounded"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {selectedExamIds.map((id, i) => {
                  const exam = examList.find((e) => e._id === id);
                  return (
                    <span
                      key={i}
                      className="bg-green-100 px-2 py-1 rounded flex items-center gap-2"
                    >
                      {exam?.name}
                      <button
                        type="button"
                        onClick={() => handleRemoveExam(i)}
                        className="text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    </span>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block mb-1 font-medium">
                Eligibility Requirements
              </label>
              <div className="grid grid-cols-2 gap-2">
                {eligibilityOptions.map((option) => (
                  <label key={option} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={eligibilityRequirements.includes(option)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setEligibilityRequirements([
                            ...eligibilityRequirements,
                            option,
                          ]);
                        } else {
                          setEligibilityRequirements(
                            eligibilityRequirements.filter(
                              (item) => item !== option
                            )
                          );
                        }
                      }}
                    />
                    {option}
                  </label>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Submit
              </button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
