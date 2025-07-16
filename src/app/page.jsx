
import CardList from "./components/cardlist/CardList";
import CategoryList from "./components/CategoryList/CategoryList";
import Featured from "./components/featured/Featured";
import styles from "./homepage.module.css";
import Menu from "./components/menu/menu";
import Link from 'next/link'; 

// homepage that is shown by default

export default function Home() {
  return (
    <div className= {styles.container}>
      <Featured/>
      <CategoryList/>
      <div className= {styles.content}>
        <CardList/>
        <Menu/>
      </div>
      
    </div>
  );
}

