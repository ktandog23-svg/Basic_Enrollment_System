/*
 * Student Information and Enrollment System
 * Flow: read form -> validate -> build one record object -> show it in the record panel.
 */

// ===== Validation rules: one entry per form field (keeps validation code from repeating) =====
const FIELD_RULES = [
  {
    name: "studentId",
    label: "Student ID",
    pattern: /^\d{4}-\d{3}$/,
    formatMessage: "Use the format YYYY-NNN, for example 2026-001."
  },
  { name: "fullName",         label: "Full name" },
  { name: "course",           label: "Course" },
  { name: "yearLevel",        label: "Year level" },
  { name: "subjectName",      label: "Subject name" },
  { name: "enrollmentStatus", label: "Enrollment status" }
];

// ===== Page elements =====
const enrollmentForm = document.getElementById("enrollmentForm");
const recordCard     = document.getElementById("recordCard");
const emptyMessage   = document.getElementById("emptyMessage");
const statusBadge    = document.getElementById("statusBadge");

// ===== Validation =====

// Returns an error message for one field, or "" if the value is valid.
function getFieldError(rule, value) {
  if (value === "") {
    return rule.label + " is required.";
  }
  if (rule.pattern && !rule.pattern.test(value)) {
    return rule.formatMessage;
  }
  return "";
}

// Shows or clears the error message under a field.
function showFieldError(fieldName, message) {
  const input = document.getElementById(fieldName);
  document.getElementById(fieldName + "-error").textContent = message;
  input.closest(".field").classList.toggle("invalid", message !== "");
  input.setAttribute("aria-invalid", message !== "");
}

// Validates every field. Returns true only when all fields pass.
function validateForm() {
  let isFormValid = true;

  FIELD_RULES.forEach(function (rule) {
    const value = enrollmentForm.elements[rule.name].value.trim();
    const message = getFieldError(rule, value);
    showFieldError(rule.name, message);
    if (message !== "") {
      isFormValid = false;
    }
  });

  return isFormValid;
}

// ===== Integration: combine student + enrollment data into one record =====
function buildStudentRecord() {
  const record = {};
  FIELD_RULES.forEach(function (rule) {
    record[rule.name] = enrollmentForm.elements[rule.name].value.trim();
  });
  return record;
}

// ===== Display =====
function displayRecord(record) {
  // Fill each output element whose data-output matches a record key.
  Object.keys(record).forEach(function (key) {
    document.querySelector('[data-output="' + key + '"]').textContent = record[key];
  });

  // Color the badge: "Enrolled" -> green, "Pending" -> amber.
  statusBadge.className = "badge " + record.enrollmentStatus.toLowerCase();

  emptyMessage.hidden = true;
  recordCard.hidden = false;
}

// ===== Events =====
enrollmentForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stay on the page

  if (validateForm()) {
    displayRecord(buildStudentRecord());
  }
});

// Clear form: also remove error messages and hide the record.
enrollmentForm.addEventListener("reset", function () {
  FIELD_RULES.forEach(function (rule) {
    showFieldError(rule.name, "");
  });
  recordCard.hidden = true;
  emptyMessage.hidden = false;
});

// Clear a field's error as soon as the user fixes it.
FIELD_RULES.forEach(function (rule) {
  const input = document.getElementById(rule.name);
  input.addEventListener("input", function () {
    showFieldError(rule.name, getFieldError(rule, input.value.trim()));
  });
});
