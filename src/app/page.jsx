import Image from "next/image";
import styles from "./page.module.css";
import Title from "./components/Title"
import Counter from "./components/Counter"
import CSRFChecker from "./components/csrfCheck";
import GetFlexPeriods from "./components/GetFlexPeriods";

export default function Home() {
  return (
    <div className="title">
      {/* <Title></Title> */}
      <Counter></Counter>
      <CSRFChecker></CSRFChecker>
      <GetFlexPeriods></GetFlexPeriods>
    </div>
  );
}
