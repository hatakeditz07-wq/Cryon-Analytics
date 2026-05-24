const channels = [
  { name: "PNX", views: "125K", likes: "14K", eng: "11%" },
  { name: "Hokage", views: "98K", likes: "9K", eng: "9%" },
  { name: "Enma", views: "150K", likes: "18K", eng: "12%" },
  { name: "Skypia", views: "210K", likes: "26K", eng: "13%" },
  { name: "Skype", views: "170K", likes: "20K", eng: "11%" }
]

export default function App() {
  return (
    <div style={{background:'#000',color:'#fff',minHeight:'100vh',padding:'20px',fontFamily:'Arial'}}>
      <h1 style={{fontSize:'40px'}}>Cryon YT Analytics</h1>
      <p>Live Promo Dashboard</p>

      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:'20px',marginTop:'30px'}}>
        <div style={{background:'#111',padding:'20px',borderRadius:'20px'}}>
          <h3>Total Channels</h3>
          <h1>34</h1>
        </div>

        <div style={{background:'#111',padding:'20px',borderRadius:'20px'}}>
          <h3>Total Views</h3>
          <h1>3.2M+</h1>
        </div>

        <div style={{background:'#111',padding:'20px',borderRadius:'20px'}}>
          <h3>Average ENG.</h3>
          <h1>10.8%</h1>
        </div>
      </div>

      <table style={{width:'100%',marginTop:'40px',borderCollapse:'collapse'}}>
        <thead>
          <tr style={{background:'#111'}}>
            <th style={{padding:'15px'}}>Channel</th>
            <th>Views</th>
            <th>Likes</th>
            <th>ENG.</th>
          </tr>
        </thead>

        <tbody>
          {channels.map((c,index)=>(
            <tr key={index} style={{borderBottom:'1px solid #222'}}>
              <td style={{padding:'15px'}}>{c.name}</td>
              <td>{c.views}</td>
              <td>{c.likes}</td>
              <td>{c.eng}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
