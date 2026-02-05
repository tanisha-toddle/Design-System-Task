import type { ColumnType } from "../types/components/Table";
import type { SampleTableData } from "../controllers/TableController/TableController";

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
        onEdit : (updatedValue, rowIndex = 0, colIndex = 0) => console.log(`Value at row ${rowIndex + 1} and column ${colIndex + 1} was updated to : ${updatedValue}`)
    },
    {
        key : "age",
        columnName : "Age",
        fieldType : "readonly",
        thElementProps : {
            onClick: () => console.log("hellooo")
        }
    },
    {
        key : "email",
        columnName : "Email",
        renderCell: (value) => <a href={`mailto:${value}`}>{value}</a>,
        entireColumnClassName: "email-field",
        fieldType : "readonly"
    },
    {
        key : "contact",
        columnName : "Contact",
        fieldType : "readonly"
    },
    {
        key : "subject",
        columnName : "Subject",
        fieldType : "readonly"
    },
    {
        key : "grade",
        columnName : "Grade",
        fieldType : "readonly"
    },
]