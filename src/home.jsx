import building from "../src/assets/building.jpg"
import building2 from "../src/assets/building2.jpg"
import house from "../src/assets/house.jpg"
import employee from "../src/assets/employee.jpg"
import { Link } from "react-router-dom"
import title from "../src/assets/title.jpg"
function Home() {
  return (
    <div className="h">
      <div className="nav">
        <div className="subnav1">
           <img src={title}></img>
          <h6 className="down">dubai <i class="bi bi-chevron-down" /></h6>
          <div className="down1">
            <h6>All Citys(UAE)</h6>
            <h6>dubai</h6>
            <h6>Abu dhabi</h6>
            <h6>Ras al Khaimah</h6>
            <h6>Sharjah</h6>
            <h6>Ajman</h6>
            <h6>AI AIn</h6>
          </div>
        </div>
        <div className="subnav2">
          <div className="i">
            <i class="bi bi-bell-fill"></i>
            <p>Notifications</p>
          </div>
          <div className="i">
            <i class="bi bi-search"></i>
            <p>My Searchs</p>
          </div>
          <div className="i">
            <i class="bi bi-heart-fill"></i>
            <p>Favorites</p>
          </div>
          <div className="i">
            <i class="bi bi-chat"></i>
            <p>My Chats</p>
          </div>
          <div className="i">
            <i class="bi bi-table"></i>
            <p>My Ads</p>
          </div>
        </div>
        <div className="subnav3">
          Log in or Sing up
          <button className="btn btn-danger">Place your ads</button>
        </div>
      </div>
      <div className="nav2">
        <div className="show1">
          Motors
          <button className="btn btn-danger">new</button>
        </div>
        <div className="showA">
          <h6>Used cars</h6>
          <h6>New cars</h6>
          <p>Rental cars</p>
          <p>Motercycles</p>
          <p>Auto Accessories & parts</p>
          <p>Hevy vehicles</p>
          <p>Boats</p>
          <p>Nember plate</p>
        </div>
        <div className="show2">
          Property
          <button className="btn btn-danger">new</button>
        </div>
        <div className="showB">
          <h6>For Rent</h6>
          <p>Residintial</p>
          <p>Commercial</p>
          <p>Rooms For Rent</p>
          <p>Monthly Short Term</p>
          <p>Dily Short Term</p>
          <h6>For Sale</h6>
          <p>New Projects</p>
          <p>Residential</p>
          <p>Commercial</p>
          <p>Off-Plan</p>
          <p>Land</p>
          <p>Multipel Units</p>
          <h6>Agent & Agency Search</h6>
        </div>
        <div className="show3">Jobs</div>
        <div className="showC">
          <h6>Jobs seekers</h6>
          <h6>Jobs By Catergories</h6>
          <p>Jobs by Types</p>
          <p>Job by Qualificitions</p>
          <h6>Recruiters</h6>
          <p>Jobs seeker by Catergories</p>
          <p>Job seeker by Types</p>
          <p>Jobs seeker by Qualifications</p>
          <h6>Hire With Us</h6>
        </div>
        <div className="show4">Clssifieds</div>
        <div className="showD">
          <h6>Electronics</h6>
          <h6>Computrs & Networking</h6>
          <h6>Business & Industrial</h6>
          <h6>Home Applinces</h6>
          <p>sprtes equipments</p>
          <p>Clothing &Accessories</p>
          <p>Camers & Imaging</p>
          <p>Jewelry & Watchs</p>
          <p>Pets</p>
          <p>Musical instruments</p>
          <p>Gaming</p>
          <p>Baby itens</p>
        </div>
        <div className="show5">Furniture & Gurdern</div>
        <div className="showE">
          <h6>Furniture</h6>
          <p>Home Accesories</p>
          <p>Garden & Outdoor</p>
          <p>Lighting & Fans</p>
          <p>Rugs & Carpets</p>
          <p>Curtains & Blinds</p>
          <p>Tool & Home Improments</p>
        </div>
        <div className="show6">Mobiles & Tables</div>
        <div className="showF">
          <h6>Mobile phones</h6>
         <p>Mobiles Phones & Tablet</p>
         <p>Accessories</p>
         <p>Tablets</p>
         <p>Other Mobiles & Tablets</p>
        </div>
        <div className="show7">Community</div>
        <div className="showG">
          <h6>Auto Services</h6>
         <p>Consultancy Services</p>
         <p>Domistic</p>
         <p>Event & Entertainment</p>
         <p>Freelancers</p>
         <p>Helth & welbeing</p>
         <p>Services</p>
         <p>Homemaintenance</p>
         <p>Movies & Emovals</p>
         <p>Other Services</p>
         <p>Restoration & Repairs</p>
        </div>
      </div><br/>
      <div className="img">
        <img src={building}></img>
        <h3>The best place to buy your house,sell your car and find a job Dubai</h3>
      </div>
      <div className="box2">
        <div className="box3">
          <div>Searchin in</div>
          <div>All</div>
          <div>Motors</div>
          <div>jobs</div>
          <div>Classified</div>
          <div>Property</div>
          <div>New projects</div>
          <div>Community</div>
        </div>
        <div>
          <input type="text"></input>
          <button className="btn btn-danger">Search</button>
        </div>
      </div><br />
      <div id="carouselExampleDark" class="carousel carousel-dark slide">
        <div class="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>
        <div class="carousel-inner">
          <div class="carousel-item active" data-bs-interval="10000">
            <img src={house} class="d-block w-100" alt="..." />
            <div class="carousel-caption d-none d-md-block">
              <h2>Looking to sell or rent your home?</h2>
              <p>Reach more buyers or renters through an expert agent</p>
              <button class="btn btn-light">Get Started <i class="bi bi-arrow-right" /></button>
            </div>
          </div>
          <div class="carousel-item" data-bs-interval="2000">
            <img src={building2} class="d-block w-100" alt="..." />
            <div class="carousel-caption d-none d-md-block">
              <h2>Introductino of New Projects</h2>
              <p>Get access to tha latest propertys developement</p>
              <button class="btn btn-light">Explore Now <i class="bi bi-arrow-right" /></button>
            </div>
          </div>
          <div class="carousel-item">
            <img src={employee} class="d-block w-100" alt="..." />
            <div class="carousel-caption d-none d-md-block">
              <h2>Discover Agents and Agencies!</h2>
              <p>Connect with our partners to find your ideal home!</p>
              <button class="btn btn-light">Browse Now <i class="bi bi-arrow-right" /></button>
            </div>
          </div>
        </div>
        <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="prev">
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="next">
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div>
      <div className="boxh">
        <h2>Popular Catagories</h2>
      </div>
      <div className="box5">
        <div>
          <div>
            <i class="bi bi-car-front-fill"></i>
            Motors
          </div>
          <div>Used Cars</div>
          <div>Rentel Cars</div>
          <div>New Cars</div>
          <div>Export Cars</div>
          <Link to="/moters">
            <div>All in moters</div>
          </Link>
        </div>
        <div>
          <div>
            <i class="bi bi-building"></i>
            Property for Rent
          </div>
          <div>Residential</div>
          <div>Commerical</div>
          <div>Rooms for rent</div>
          <div>Monthly short term</div>
          <Link to="/house">
            <div>All in Property for rent</div>
          </Link>
        </div>
        <div>
          <div>
            <i class="bi bi-people-fill"></i>
            community
          </div>
          <div>Residential</div>
          <div>Commerical</div>
          <div>New Projects</div>
          <div>Off-Plan</div>
          <Link to="/community">
            <div> All in community</div>
          </Link>
        </div>
      </div><br />
      <div className="box5">
        <div>
          <div>
            <i class="bi bi-wrench"></i>
            Classified
          </div>
          <div>Used Cars</div>
          <div>Rentel Cars</div>
          <div>New Cars</div>
          <div>Export Cars</div>
          <Link to="/classified">
            <div>All in Classifieds</div>
          </Link>
        </div>
        <div>
          <div>
            <i class="bi bi-person-fill"></i>
            Jobs
          </div>
          <div>Accountin/Fainance</div>
          <div>Enginireeing</div>
          <div>Sales/business devoloper</div>
          <div>Secretarial/Front Office</div>
          <Link to="/job">
            <div>All in Jobs</div>
          </Link>
        </div>
        <div>
          <div>
            <i class="bi bi-sofa-fill"></i>
            Furniture,garden
          </div>
          <div>Freelancer</div>
          <div>Home Maintenance</div>
          <div>Other Services</div>
          <div>Tutors & Classes</div>
          <Link to="/furniture">
            <div>All in furniture garden</div>
          </Link>
        </div>
      </div>
      <div className="nav3">
        <div className="tick">
          <i class="bi bi-patch-check-fill" id="correct"></i>
        </div>
        <div className="ht">Got a verified badge yet?</div>
        <div>Get more visibility
          Enhance your credibility</div>
        <button class="btn btn-light">Get Started</button>
      </div>
      <h1>popular in residintil for Rent</h1>
      <br />  
      <div class="container text-center">
        <div class="row">
          <div class="col">
            <div class="card" id="chandu">
                <img src="https://th.bing.com/th/id/OIP.yuxVNXPMOEltGvgE076A3gHaEL?w=326&h=183&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=" class="card-img-top" alt="..." />
             <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 89,000</h5>
                <p class="card-text">Toyota • Prado • VXR</p>
                <p>2016 • 63,256 km</p>
                <Link to="/motercard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://images.caricos.com/a/audi/2016_audi_a3_e-tron/images/2560x1440/2016_audi_a3_e-tron_2_2560x1440.jpg" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 85,000</h5>
                <p class="card-text">Lexus • GX 460 • Prestige</p>
                <p>2016 • 246,033 km</p>
                <Link to="/motercard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://tse4.mm.bing.net/th/id/OIP.niahx6oM7E-cMWdTyOamJgHaEx?rs=1&pid=ImgDetMain&o=7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 59,900</h5>
                <p class="card-text">Lincoln • MKC • Premiere</p>
                <p>2019 • 58,198 km</p>
                <Link to="/motercard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://i.pinimg.com/originals/1e/f1/fe/1ef1feac5dac3cc57ac1b1af9b8a857f.jpg" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 44,900</h5>
                <p class="card-text">Infiniti • QX80 • Luxury</p>
                <p>2014 • 220,657 km</p>
                <Link to="/motercard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://preview.redd.it/the-year-is-2021-and-you-want-a-new-midsize-sedan-with-the-v0-ajs4zletewgc1.jpg?width=1440&format=pjpg&auto=webp&s=728bd5d35058b62aad9456704ec704533fa525fe" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 249,999</h5>
                <p class="card-text">Audi • S3/RS3 • RS</p>
                <p>2024 • 33,599 km</p>
                <Link to="/motercard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <br />
      <div class="container text-center">
        <div class="row">
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.9OwRq97j4zYTItkpq4MyggHaFE?w=276&h=188&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 1,249</h5>
                <p class="card-text">NEW CAPSULE PARTITIONS APAR</p>
                <p>Capital Golden Tower, Business Bay</p>
                <Link to="/housecard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.3tVelcyx7Dbqalw_UIeY3AHaE6?w=270&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 4,500</h5>
                <p class="card-text">Private Room | Al Bidaa | Beautiful P</p>
                <p>Al Satwa</p>
                <Link to="/housecard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.Th-Ek21MMruoBKzE-lBWEgHaE8?w=269&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 6,000</h5>
                <p class="card-text">Fully furnished private room for rent</p>
               <p>Fully furnished private room for rent</p>
               <Link to="/housecard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.OMMzkfwsZHQ3t_aQgxQnXQHaE8?w=283&h=188&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 1,600</h5>
                <p class="card-text">PREMIUM PARTITION AVAILABLE F</p>
                <p>Dubai Investment Park (DIP)</p>
                <Link to="/housecard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.kPoXq3qJ_1wVlvU4CysZvwHaEK?w=274&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 3,199</h5>
                <p class="card-text">Master room available for rent</p>
               <p>Al Nahda 2, Al Nahda (Dubai)</p>
               <Link to="/housecard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <br />
      <div class="container text-center">
        <div class="row">
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.yjGmpoS_ZN06Pjtc1tElZwHaDa?w=339&h=161&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 720,000</h5>
                <p class="card-text">Studio • 1 Bath</p>
               <p>Peace Lagoons II by Peace Homes, Dubai Land Residence Complex</p>
                <Link to="/communitycard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.LEzkG6gehjviQLJU3rbR7wHaDt?w=300&h=175&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 3,199,990</h5>
                <p class="card-text">2 Beds • 3 Baths</p>
               <p>DAMAC Maison The Distinction, Downtown Dubai</p>
                <Link to="/communitycard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.apYjnR3uIxrKo3l5eIbwEgHaEJ?w=307&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 557,000</h5>
                <p class="card-text">Studio • 1 Bath</p>
              <p>Azizi Milan 51, Azizi Milan, City of Arabia</p>
               <Link to="/communitycard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.dwDs2c-A_m20Fw6_Wy7QRwHaEK?w=322&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 1,856,309</h5>
                <p class="card-text">1 Bed • 2 Baths</p>
               <p>Mayfair Gardens, Jumeirah Garden City, Al Satwa</p>
                <Link to="/communitycard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.FE9cuzP9Leqa5qeXHvQa5wHaD2?w=327&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 570,000</h5>
                <p class="card-text">Studio • 1 Bath</p>
               <p>Azizi Milan 51, Azizi Milan, City of Arabia</p>
                <Link to="/communitycard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <br />
      <div class="container text-center">
        <div class="row">
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.i2NvBLpsftzY3valUceUmAHaEJ?w=300&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 5,800</h5>
                <p class="card-text">MacBook Pro M3 16 inch 512GB 18</p>
               <p>Barsha Heights (Tecom)</p>
               <Link to="/classifiedcard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.lYmRXQp3GQawOJ61AvbtUwHaFg?w=241&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 3,850</h5>
                <p class="card-text">The Samsung Odyssey OLED G9 i</p>
               <p>Naif</p>
               <Link to="/classifiedcard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.30y29wUXqS17aMfWTdQ7rQHaE8?w=275&h=183&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 4,950</h5>
                <p class="card-text">The Apple Odyssey OLED G9 i</p>
               <p>Naif</p>
               <Link to="/classifiedcard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.ZqJzzWxvsKI1NL5ETUkxiwHaEK?w=288&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." /> 
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 1,499</h5>
                <p class="card-text">MSI GT73VR 7RF Titan Pro – i7-782</p>
              <p>Jumeirah Lake Towers (JLT)</p>
              <Link to="/classifiedcard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.PtQNDDVk36cpcjEfdTQD-QHaE8?w=273&h=182&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 3,900</h5>
                <p class="card-text">The Samsung Odyssey OLED G9 is a </p>
               <p>JVC District 11</p>
               <Link to="/classifiedcard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <br />
      <div class="container text-center">
        <div class="row">
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.6dXIWiyBSKIxe5bUixMPrwHaE8?w=296&h=197&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">Card title</h5>
                <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
               <p></p>
               <Link to="/jobcard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.mgxWhwDXHQ1kiUrMburC0QHaE8?w=299&h=200&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">Card title</h5>
                <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                <p></p>
                <Link to="/jobcard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://tse1.mm.bing.net/th/id/OIP.9LxzrYm_VCeZkE27K9MfOgHaEf?rs=1&pid=ImgDetMain&o=7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">Card title</h5>
                <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
              <p></p>
              <Link to="/jobcard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.Rt0-LeIcDaIIXVMb2ffAHwHaE8?w=287&h=191&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">Card title</h5>
                <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
               <p></p>
               <Link to="/jobcard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.5nx7ecuOz3cT18sW5wg-BwHaE8?w=287&h=191&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">Card title</h5>
                <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                <p></p>
                <Link to="/jobcard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <br />
      <div class="container text-center">
        <div class="row">
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.srbhHajU4Q5-CbJg1X9GAAHaFj?w=312&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 250,000</h5>
                <p class="card-text">3 Beds • 4 Baths</p>
               <p>The Park Villas, DAMAC Hills</p>
               <Link to="/furniturecard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.2LgG_ZfUYXSlb2WWZOl4VwHaE8?w=279&h=186&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 130,000</h5>
                <p class="card-text">1 Bed • 1 Bath</p>
                <p>Creek Edge Tower 1, Creek Edge, Dubai Creek Harbour</p>
                <Link to="/furniturecard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.fFueVtRMEu00wJHnffCifgHaE8?w=275&h=183&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 220,000</h5>
                <p class="card-text">1 Bed • 1 Bath</p>
                <p>Jumeirah Gate Tower 2,Address Residences Resort and Spa,</p>
                <Link to="/furniturecard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.X0Bl2mKKMIoR5cIMRuJHkgHaEl?w=299&h=185&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 165,000</h5>
                <p class="card-text">2 Beds • 2 Baths</p>
                <p>Creek Horizon Tower 2, Creek Horizon, Dubai Creek Harbour</p>
                <Link to="/furniturecard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card" id="chandu">
              <img src="https://th.bing.com/th/id/OIP.Ki4pqYWehYu4wN1MN5gApAHaE8?w=279&h=186&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" class="card-img-top" alt="..." />
              <div class="card-body">
                <h5 class="card-title" id="chandu1">AED 130,000</h5>
                <p class="card-text">2 Beds • 4 Baths</p>
               <p>Qasar Al Mankhool, Al Mankhool, Bur Dubai</p>
               <Link to="/furniturecard">
                <p>More details</p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <br />
    </div>
  )
}
export default Home