import styles from "./Navigation.module.css";
const Navigation = () => {

    console.log(styles);
    

    return(<nav className= {`${styles.navigation} container`}>
         <div className="logo">
            <img src ="/images/logo.png" alt=""/>

        </div>
        <ul>
            <li>Home</li>
            <li>Contect </li>
            <li>About</li>
        </ul>

    </nav>
       
    )
}  
export default Navigation;