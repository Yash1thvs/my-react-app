import Footer from "./components/Footer";
import Header from "./components/Header";
import ProfileCard from "./components/ProfileCard";
import Home from "./Pages/Home";

const data = [
  {
    "id": 1,
    "name": "Yashvanth",
    "role": "Developer",
    "profilePic": "https://i.pravatar.cc/100?img=1" 
  },
  {
    "id": 2,
    "name": "Vinay Sagar",
    "role": "Devops Engineer",
    "profilePic": "https://i.pravatar.cc/100?img=2" 
  }
]

function App() {

  const profileCard = data.map((item) => {
    return <ProfileCard 
            key={item.id} 
            name={item.name} 
            role={item.role} 
            profilePic={item.profilePic} 
         />
  });
  
  return (
    <div>
      <Header />
      <Home />
      {profileCard}
      <Footer />
    </div>
  );
}

export default App;
