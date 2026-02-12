import { useState } from 'react'
import type { ButtonProps } from '../../types/components/Button';
import './ButtonController.css'
import Button from '../../components/Button/Button';
import Controllers from './Controllers';
import type { ControllerProps } from '../../types/components/Controllers';

const ButtonController: React.FC<ControllerProps> = ({ showControls }) => {

    const [buttonProps, setButtonProps] = useState<ButtonProps>({
        label: "Button Text",
        size: 'md',
        variant: 'primary',
        loading: false,
        isSelected: false,
        startIcon: undefined,
        endIcon: undefined,
        disabled: false
    });

    return (
        <div className='controller-wrapper'>

            <div className='component-wrapper'>
                <Button
                    {...buttonProps}
                />
            </div>
            {
                showControls &&

                <Controllers
                    componentProps={buttonProps}
                    setComponentProps={setButtonProps}
                />

            }

        </div>
    )
}

export default ButtonController