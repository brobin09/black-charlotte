const westStart=sites.length
function west(area,address,x,y,ref){
 const s=site(area,address,[x,y],ref||'Approximate street reference. House numbers come from the directories. Pins do not identify individual parcels.')
 s.west=true;return s
}
const block=(n,x,y)=>west('West Charlotte · Biddleville','Beatties Ford Road · '+n+' block',x,y)
const three=block(300,35.24532,-80.857104),four=block(400,35.246004,-80.856887),five=block(500,35.247558,-80.8567),six=block(600,35.249011,-80.856543)
function group(s,y,p,lines){
 for(const item of lines.split('|')){
 const [address,name,type='Residents',note]=item.split(':')
 entry(s,y,p,name,type,address+' Beatties Ford Road'+(note?' · '+note:''))
 }
}
group(three,1932,576,'301:Wilma Williams|305:Russell L. Anderson|319:Wm Tate|323:Floyd J. Anderson|327:Paul H. Richardson|332:Kathleen Alston|334:Junius A. Alexander:Dining:Restaurant|335:Wm M. Lee:Dining:Restaurant|337:Wm M. Lee')
group(three,1939,743,'331:Anthony Barber Shop:Personal services|332:Wm S. Anderson|333:Grand Theatre:Entertainment:Motion pictures|334:Jas J. Johnson:Dining:Restaurant|335:Lillie Alexander:Dining:Restaurant')
group(three,1940,1059,'333:Grand Theatre:Entertainment:Motion pictures')
group(three,1945,876,'333:Grand Theatre:Entertainment:Motion pictures')
group(four,1932,576,'400:Ollie C. Worsley:Retail:Grocer|401:Wm H. Stinson & Son:Commerce:Filling station|404:Jas Price|406:Mary Elder|407:Wm H. Stinson|412:Sarah Alexander|415:Erastus M. Hairston|416:Josephine Lowery|417:Rachel Henderson|420:Danl Elder|421:Jas C. Jarrett|422:Edw Horton|424:Biddleville Funeral Home:Funeral services|425:Edw Crawford|428:King Willis|430:Otis Crosby|431:Berry McKee')
for(const [y,p] of [[1939,743],[1940,789]]){
 group(four,y,p,'401:Wm H. Stinson & Son:Commerce:Filling station|404:Ella Hoskins|407:Wm H. Stinson|412:Alex Gale|416:Norman G. Edwards|417:Delia Robinson|420:Edwin B. Hill|421:Jas C. Jarrett|422:Robt C. Cowan|424:Hairston Funeral Home:Funeral services|431:Pinckney Russell')
 group(five,y,p,'500:Hiram D. Elder:Retail:Grocer|501:I. Haynes Williams|502:Dinah Goodwin|504:Raymond Massey|505:Victor C. French|514:Preston J. Jamison')
}
group(four,1939,743,'406:Jas Lee|423:John Simpson|426:Herman Frazier')
group(four,1940,789,'402:Grand Lunch Shoppe:Commerce:Storage listing|406:Gertrude Lee|409:Sterling F. Hogans|415:Erastus M. Hairston|423:Jas H. Holmes|426:Kennis Robinson|430:Jas Gill')
group(four,1940,299,'415:Erastus M. Hairston and Lula:Residents:Alphabetical entry names Lula and gives Erastus’s occupation as bricklayer')
group(four,1945,877,'409:Sterling F. Hogans|415:Erastus Hairston|416:Norman G. Edwards|417:Matthew Stanley|421:Jas C. Jarrett|422:Andrew Mobley|423:Dora Black|424:Hairston Funeral Home:Funeral services|430:J. T. Griffin:Dining:Restaurant|431:Hattie P. Russell')
group(five,1932,576,'501:I. Haynes Williams|502:Sallie Cook|504:Wm R. Massey')
group(five,1940,789,'513:Mary A. Hull:Personal services:Dressmaker|518:Henry Davis|526:Harry Sadler|528:A. Lee Cathey:Retail:Grocer|529:Albert Springs|536:Wm R. Young|537:Henry Graham|540:Louie Torrence')
group(five,1940,196,'518:Henry Davis and Jessie:Residents:Alphabetical entry lists Henry as a laborer')
group(five,1945,877,'501:Dora Williams|502:Dinah Goodwin|504:Boyce Clinton|513:Mary A. Hull:Personal services:Dressmaker|514:Preston J. Jamison|521:Eliza Gabriel|522:Frank C. Shirley|537:Clara Fincher')
group(six,1940,789,'600:Mamie Ethridge|601:Dollie Young|606:Clarence Sullivan|608:Thos Johnson|609:Wm K. Knox|610:Wm Adams|615:John C. Dwiggins|616:Joretta Grier|619:Henry C. Dugas:Finance:Insurance|619:Mamie C. Dugas:Education:Music teacher')
const early=west('Washington Heights','Beatty Ford Road · early households',35.252803,-80.85612,'Street reference at Oaklawn. The 1925 directory uses Washington Heights abbreviations without house numbers.')
for(const [page,name,detail] of [[119,'Susan Allen','Domestic work'],[119,'Theodore Allen','Laborer'],[132,'Rev. Wm M. Armstrong and Winnie','Builder'],[172,'David Black','Driver'],[174,'Walter Black and Jennie','Laborer']])entry(early,1925,page,name,'Residents',detail+' · Beatty Ford Road')
const mat=west('Biddleville','Mattoon Street and campus vicinity',35.249182,-80.857957,'Mattoon and Campus street reference. Street names and spelling vary across editions.')
entry(mat,1925,174,'Chas Blackman and Phyllis','Residents','Carmel Street · laborer')
entry(mat,1925,168,'Biddleville Presbyterian Church','Religion','Rev. L. B. West · listed near Carmel')
for(const [y,p] of [[1932,101],[1939,804],[1940,848]])entry(mat,y,p,'Biddleville Presbyterian Church','Religion','403 Mattoon Street')
for(const [y,p] of [[1925,44],[1932,215],[1939,977],[1940,803],[1945,892]])entry(mat,y,p,'Gethsemane A.M.E. Zion Church','Religion',y===1925?'Carmel Street':'535 Carmel Street · some editions give 535–537')
const sch=west('Biddleville','701 Beatties Ford Road',35.249349,-80.856505)
for(const [y,p] of [[1932,576],[1939,743],[1940,789],[1945,877]])entry(sch,y,p,'Biddleville Graded School','Education','School listing on Beatties Ford Road')
const wc=west('West Charlotte','1415 Beatties Ford Road',35.256159,-80.855711,'Corridor reference at Celia Avenue.')
const senior=west('West Charlotte','2219 Senior Drive',35.268662,-80.856626,'Street reference at Kendall Drive.')
const elementary=west('University Park','2400 Hildebrand Street',35.260928,-80.857339,'Hildebrand Street reference near Maribel Avenue.')
const church=west('University Park','Keller Avenue',35.265452,-80.854198,'Keller Avenue at Beatties Ford Road · street reference only.')
const eat=west('University Park · LaSalle','2023 Beatties Ford Road',35.262992,-80.854715,'LaSalle intersection. Different businesses occupied the center over time.')
const museum='https://www.museumofthenewsouth.org/digital/west-charlotte-high-school/'
const park='https://www.thecharlottepost.com/index.php?category=Life+and+Religion&refno=1312&src=news'
const county='https://blog.mecknc.gov/three-historic-landmarks-to-see-this-black-history-month/'
function eventAt(s,y,name,k,d,label,url,owned=false){s.records.push([name,k,d,0,y,{label,url,owned}])}
eventAt(wc,1938,'West Charlotte High School','Education','The school opened with 17 classrooms and science laboratories.','Levine Museum of the New South',museum)
entry(wc,1945,627,'West Charlotte High School','Education','Principal C. L. Blake and secretary M. Eliz Riddick appear in the directory.')
eventAt(senior,1954,'West Charlotte High School','Education','The school moved here from 1415 Beatties Ford Road.','Levine Museum of the New South',museum)
eventAt(elementary,1958,'University Park Elementary','Education','Elizabeth “Libby” Randolph opened the school in September after teaching at West Charlotte. The neighborhood developed in the late 1950s.','Charlotte-Mecklenburg Schools','https://universityparkes.cmsk12.org/our-school/about-us')
for(const [y,d] of [[1961,'The congregation moved to Keller Avenue and took the University Park name. Its roots go back to Gilfield Missionary Baptist Church in 1913.'],[1982,'The congregation built a larger sanctuary on Keller Avenue.'],[1990,'Claude R. Alexander became pastor.']])eventAt(church,y,'University Park Baptist Church','Religion',d,'The Charlotte Post · church history',park)
eventAt(church,1977,'University Park Baptist Church','Religion','Church news in the March 24 edition. The Keller Avenue location comes from the later church history.','The Charlotte Post · March 24',postLink('1977-03-24',6))
function postLink(d,p){return 'https://newspapers.digitalnc.org/lccn/sn88063138/'+d+'/ed-1/seq-'+p+'.pdf'}
eventAt(eat,1970,'McDonald’s Cafeteria','Dining','John McDonald opened his Charlotte cafeteria here. Community groups used the restaurant as a meeting place.','Mecklenburg County',county,true)
eventAt(eat,2022,'Archive CLT','Dining','Cheryse Terry’s coffee shop brought Black history and culture into the former shopping center.','WFAE · ownership profile','https://www.wfae.org/race-equity/2022-12-23/a-coffee-shop-in-west-charlotte-preserves-black-history-and-culture',true)
eventAt(eat,2024,'Archive CLT','Dining','The Post places the coffeehouse in Unit D. See the 2022 entry for ownership evidence.','The Charlotte Post · July 31','https://www.thecharlottepost.com/news/2024/07/31/life-and-religion/part-coffeehouse-and-part-time-machine.-all-culture./')
eventAt(three,1967,'Grand Theatre','Entertainment','The theater closed in 1967. Its role as a gathering place for Black audiences is documented. Ownership remains unverified.','Mecklenburg County',county)
const club=west('Washington Heights','921 Beatties Ford Road',35.252035,-80.856204,'Street reference near Sanders Avenue.')
entry(club,1945,877,'Excelsior Club','Entertainment','The club appears in the street guide at 921 Beatties Ford Road.')
