import type { ColumnType } from "../types/components/Table";
import type { SampleTableData } from "../controllers/TableController/TableController";
import { gradeComparator } from "../utils/gradeComparator";

const subjectDropdownOptions = [
  { id: "maths", displayName: "Mathematics" },
  { id: "physics", displayName: "Physics" },
  { id: "chemistry", displayName: "Chemistry" },
  { id: "biology", displayName: "Biology" },
  { id: "english", displayName: "English" },
  { id: "history", displayName: "History" },
  { id: "geography", displayName: "Geography" },
  { id: "computer_science", displayName: "Computer Science" },
];


const gradeDropdownOptions = [
  { id: "A+", displayName: "A+" },
  { id: "A", displayName: "A" },
  { id: "A-", displayName: "A-" },

  { id: "B+", displayName: "B+" },
  { id: "B", displayName: "B" },
  { id: "B-", displayName: "B-" },

  { id: "C+", displayName: "C+" },
  { id: "C", displayName: "C" },
  { id: "C-", displayName: "C-" },

  { id: "D", displayName: "D" },
  { id: "F", displayName: "F" },
];


export const sampleColumnConfig : ColumnType<SampleTableData>[] = [
    {
        key : "id",
        columnName : "Id",
        fieldType : "readonly"
    },
    {
        key : "roll_no",
        columnName : "Roll No",
        fieldType : "readonly"
    },
    {
        key : "name",
        columnName : "Student Name",
        fieldType : "editableText",
        textType : "text",
        onEdit : (colKey, updatedValue, row, rowIndex, colIndex) =>  console.log(`Cell updated → Row ${rowIndex ?? ''}, Column ${colIndex ?? ""} (${String(colKey)}) = ${updatedValue} `)
    },
    {
        key : "age",
        columnName : "Age",
        fieldType : "editableText",
        textType : "number",
        onEdit : (colKey, updatedValue, row, rowIndex, colIndex) =>  console.log(`Cell updated → Row ${rowIndex ?? ''}, Column ${colIndex ?? ""} (${String(colKey)}) = ${updatedValue} `)
    },
    {
        key : "email",
        columnName : "Email",
        renderCell: (value) => <a href={`mailto:${value}`}>{value}</a>,
        entireColumnClassName: "email-field",
        fieldType : "custom"
    },
    {
        key : "contact",
        columnName : "Contact",
        fieldType : "readonly"
    },
    {
        key : "subject",
        columnName : "Subject",
        fieldType : "dropdown",
        dropdownOptions : subjectDropdownOptions,
        onEdit : (colKey, updatedValue, row, rowIndex, colIndex) =>  console.log(`Cell updated → Row ${rowIndex ?? ''}, Column ${colIndex ?? ""} (${String(colKey)}) = ${updatedValue}`)
    },
    {
        key : "grade",
        columnName : "Grade",
        fieldType : "dropdown",
        dropdownOptions: gradeDropdownOptions,
        onEdit : (colKey, updatedValue, row, rowIndex, colIndex) =>  console.log(`Cell updated → Row ${rowIndex ?? ''}, Column ${colIndex ?? ""} (${String(colKey)}) = ${updatedValue}`),
        sortComparator : gradeComparator
    }
]

export const fieldsToSearchConfig : (keyof SampleTableData)[] = [
    "name",
    "email",
    "age",
    "subject"
] 