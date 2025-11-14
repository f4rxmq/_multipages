import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      {/* <h1 className="home-Htitle">Home</h1> */}
      <div className="home-title-container">
      <span className="home-Htitle">
        HOME
      </span>
      </div>
      <img src="Profile.png" />
      <h3 className="home-name">67101868 ปวีณภัทร สินหมู่</h3>
      <h3 className="home-major">คณะเทคโนโลยีสารสนเทศ <br/>
       สาขาวิชาวิทยาการคอมพิวเตอร์และนวัตกรรมการพัฒนาซอฟต์แวร์
      </h3>
      <h3 className="home-caption">"โลกหมุนเร็ว แต่เงินหมุนไม่ทัน"</h3>
    </div>
  );
}

export default Home;
