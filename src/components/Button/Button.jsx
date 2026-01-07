import { MdMessage } from "react-icons/md";
import style from './Button.module.css';
import { MdAddCall } from "react-icons/md";

const Button = ({ isOutline, text, icons,...rest }) => {

   


    return (
        <button  {...rest}
         className={isOutline ? style.outline_btn : style.primary_btn}>

            {icons}
            {text}
        </button>
    );
};
export default Button; 