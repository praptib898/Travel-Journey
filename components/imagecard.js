export default function Journal(){
    return(
        <div className="flex">
            <div className="journal">
                <div className="imgg">
            <img src="mount_fuji.jpg"></img>
            </div>
            <div>
                <div className="flexbox">
                    <img src="location.png"></img>
                    <div className="again">
               <h5>JAPAN</h5>
               <a href="#">View on Google Maps</a>
               </div> 
               </div> 

            <div className="line">
               <h1>Mount Fuji</h1>
               <h4>12 Jan,2021 - 24 Jan, 2021</h4>
               </div>
               <p>Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). Mount Fuji is the single most popular tourist site in Japan, for both Japanese and foreign tourists.</p>
            </div>
            </div>
            <hr></hr>


            <div className="journal">
                <div className="imgg">
                    <img src="opera_house.webp"></img>
                </div>
                <div>
                    <div className="flexbox">
                        <img src="location.png"></img>
                        <div className="again">
                <h5>AUSTRALIA</h5>
               <a href="#">View on Google Maps</a> 
               </div>
               </div>

               <div className="line">
               <h1>Sydney Opera House</h1>
               <h4>27 May, 2021 - 8 Jun, 2021</h4>
               </div>

               <p>The Sydney Opera House is a multi-venue performing arts centre in Sydney. Located on the banks of the Sydney Harbour, it is often regarded as one of the 20th century's most famous and distinctive buildings</p>
                </div>
            </div>
            <hr></hr>

            <div className="journal">
                <div className="imgg">
                    <img src="geirangerfjord.jpg"></img>
                </div>
                <div>
                    <div className="flexbox">
                        <img src="location.png"></img>
                        <div className="again">
                <h5>NORWAY</h5>
               <a href="#">View on Google Maps</a> 
               </div>
               </div>

               <div className="line">
               <h1>Geirangerfjord</h1>
               <h4>01 Oct, 2021 - 18 Nov, 2021</h4>
               </div>
               <p>The Geiranger Fjord is a fjord in the Sunnmøre region of Møre og Romsdal county, Norway. It is located entirely in the Stranda Municipality.</p>
                </div>
            </div>


        </div>
    ) 
}