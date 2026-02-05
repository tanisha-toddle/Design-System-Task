import React, { useState } from 'react'
import type { ControllerProps } from '../../types/components/Controllers'
import Table from '../../components/Table/Table'
import Controllers from './Controllers'
import { fieldsToSearchConfig, sampleColumnConfig } from '../../data/columnConfig'
import data from '../../data/rowsData.json'
import './TableController.css'
import type { TableProps } from '../../types/components/Table'

export type SampleTableData = {
    id : number;
    roll_no: string;
    name : string;
    age : number;
    email : string;
    contact : string;
    subject : string;
    grade : string;
}


const TableController : React.FC<ControllerProps> = ({ showControls }) => {

    const [componentProps, setComponentProps ] = useState<TableProps<SampleTableData>>({
        rows : data,
        columns : sampleColumnConfig,
        caption : "Student Data",
        rowClassName: "",
        showSerialNumber: true,
        enableSearch: true,
        fieldsToSearch: fieldsToSearchConfig
    })
  return (
    
    <div className='table-controller-wrapper'>

        <div className='table-component-wrapper'>
            
            <Table<SampleTableData>
                {
                    ...componentProps
                }
            />
        </div>

        {
            showControls && 
            <Controllers 
                componentProps={componentProps}
                setComponentProps={setComponentProps}
            />
        }

    </div>
  )
}

export default TableController