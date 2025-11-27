import title from "../assets/title.jpg"
import { Link } from "react-router-dom"
function Community()
{
    return(
        <>
        <div className="h">
        <div className="nav">
                <div className="subnav1">
                  <Link to="/">
                    <img src={title}></img>
                    </Link>
                  <h6 className="down">dubai <i class="bi bi-chevron-down"/></h6>
                        <div className="down1">
                          <h6>All Citys (UAE)</h6>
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
                 <div className="head.b">
                <div className="hb1">
                    <div><h6>City</h6><p>Dubai</p> <i class="bi bi-chevron-down" /></div>
                    <div><h6>Make And Model</h6><p>Search Make,Model</p></div>
                    <div><h6>Price Range</h6><p>Select</p> <i class="bi bi-chevron-down" /></div>
                    <div><h6>Year</h6><p>Select</p> <i class="bi bi-chevron-down" /></div>
                    <div><h6>Kilometers</h6><p>Select</p> <i class="bi bi-chevron-down" /></div>
                    <div><h6>Filters</h6><p>Regional Specs,Know words,...</p> <i class="bi bi-chevron-down" /></div>
                </div>
            </div>
            <div className="text">
                <div>dubai</div>
                <div>motors</div>
                <p>Used Cars</p>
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
            <div className="hb2">
                <h2>Featured Listing</h2>c
                <div className="n1">
                    <div className="n">short: Default</div>
                    <div className="n">short: Default</div>
                </div>
            </div>
            <div className="hb3">
                <div id="m">Mercedes-Benz (3905)</div>
                <div id="m">Toyoto (3542)</div>
                <div id="m">BMW(1996)</div>
                <div id="m">Nissen (2435)</div>
                <div id="m">Land Rover(7865)</div>
                <div id="m">Ford(1425)</div>
                <div id="m">Porsche (1061)</div>
                <div id="m">Audi (4562)</div>
                <div id="m">View More</div>
            </div>
            <div>
                <div class="container">
                    <div class="col">
                        <div class="row g-0">
                            <div class="col-md-4">
                                <img src="https://dbz-images.dubizzle.com/images/2025/11/21/be740241-7062-4b15-8521-c13980eb7a3b/9dd62c3522e94fe2861a128940463a5c-.jpg?impolicy=lpv" class="img-fluid rounded-start" alt="..." />
                            </div>
                            <div class="col-md-8">
                                <div class="card-body">
                                    <h6 class="card-title">AED 720,000</h6>
                                    <p class="card-text">Studio • 1 Bath</p>
                                    <p class="card-text"><small class="text-muted">Peace Lagoons II by Peace Homes, Dubai Land Residence Complex</small></p>
                                </div>
                            </div>
                        </div>
                    </div><br />
                    <div class="col">
                        <div class="row g-0">
                            <div class="col-md-4">
                                <img src="https://dbz-images.dubizzle.com/images/2025/11/21/a586f616-fa29-435b-af17-0fde4a9369cf/e73a3df25583402b8567e9ec6e26e1b1-.jpg?impolicy=lpv" class="img-fluid rounded-start" alt="..." />
                            </div>
                            <div class="col-md-8">
                                <div class="card-body">
                                    <h6 class="card-title">AED 3,199,990</h6>
                                    <p class="card-text">2 Beds • 3 Baths</p>
                                    <p class="card-text"><small class="text-muted">DAMAC Maison The Distinction, Downtown Dubai</small></p>
                                </div>
                            </div>
                        </div>
                    </div><br />
                    <div class="col">
                        <div class="row g-0">
                            <div class="col-md-4">
                                <img src="https://dbz-images.dubizzle.com/images/2025/11/21/d38d30da-a7d0-4668-9b47-793c84449492/46250dcf0d7e470cbc40caf84c3d318e-.jpg?impolicy=lpv" class="img-fluid rounded-start" alt="..." />
                            </div>
                            <div class="col-md-8">
                                <div class="card-body">
                                    <h6 class="card-title">AED 557,000</h6>
                                    <p class="card-text">Studio • 1 Bath</p>
                                    <p class="card-text"><small class="text-muted">Azizi Milan 51, Azizi Milan, City of Arabia</small></p>
                                </div>
                            </div>
                        </div>
                    </div><br />
                    <div class="col">
                        <div class="row g-0">
                            <div class="col-md-4">
                                <img src="https://dbz-images.dubizzle.com/images/2025/11/21/819c585c-f5b4-4625-9c68-e8ad8afb46f5/b8d7f1cbf62844f4aa83bea5395063c9-.jpg?impolicy=lpv" class="img-fluid rounded-start" alt="..." />
                            </div>
                            <div class="col-md-8">
                                <div class="card-body">
                                    <h6 class="card-title">AED 1,856,309</h6>
                                    <p class="card-text">1 Bed • 2 Baths</p>
                                    <p class="card-text"><small class="text-muted">Mayfair Gardens, Jumeirah Garden City, Al Satwa</small></p>
                                </div>
                            </div>
                        </div>
                    </div><br />
                    <div class="col">
                        <div class="row g-0">
                            <div class="col-md-4">
                                <img src="https://dbz-images.dubizzle.com/images/2025/11/05/3d25e610-92f8-454d-aafa-85ef8fc6f084/b0f90b5b5be4474eb892c57acea0e7fd-.jpg?impolicy=lpv" class="img-fluid rounded-start" alt="..." />
                            </div>
                            <div class="col-md-8">
                                <div class="card-body">
                                    <h6 class="card-title">AED 570,000</h6>
                                    <p class="card-text">Studio • 1 Bath</p>
                                    <p class="card-text"><small class="text-muted">Azizi Milan 51, Azizi Milan, City of Arabia</small></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </> 
    )
}
export default Community