export type ControllerProps = {
    showControls: boolean
}

export type ControllersProps<T> = {
    componentProps : T,
    setComponentProps : React.Dispatch<React.SetStateAction<T>>
}