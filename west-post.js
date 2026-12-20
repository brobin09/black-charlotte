// Dates identify the publication or directory year unless the note specifies an event.
const bankOrigin='https://newspapers.digitalnc.org/lccn/sn83045120/1962-02-24/ed-1/seq-1.pdf'
const bankHistory='https://www.ncpedia.org/mechanics-and-farmers-bank'
const paperHistory='https://www.thecharlottepost.com/news/2024/01/06/50-years-of-johnson-ownership/the-post-marks-50-years-of-johnson-ownership-service/'
const pressSites=[]
function news(s,d,p,name,type,note,extra,owned=false){
 eventAt(s,+d.slice(0,4),name,type,note,'The Charlotte Post · '+d+' · scan '+p,postLink(d,p),owned)
 const src=s.records.at(-1)[5];src.issue=d;src.extra=extra;pressSites.push(src)
}
const bankSouth=west('Biddleville','101 Beatties Ford Road',35.241733,-80.858713,'Intersection reference at West Trade Street.')
const bankNorth=west('University Park','2101 Beatties Ford Road',35.262992,-80.854715,'Intersection reference at LaSalle Street. This is a different branch from 101 Beatties Ford Road.')
const shopping=west('University Park','Beatties Ford Road · shopping center',35.2638,-80.8545,'Shopping corridor reference near LaSalle Street. These pins do not identify storefront footprints.')
const keller=west('University Park','Keller Avenue · community businesses',35.265603,-80.857042,'Street reference at Senior Drive. The florist and medical center had separate addresses.')
const la=west('University Park vicinity','LaSalle Street · 2200–2300 blocks',35.262817,-80.855967,'LaSalle at Taylor Avenue. Historical addresses are grouped along the corridor.')
const eastLa=west('West Charlotte','LaSalle Street · 1700–1800 blocks',35.261905,-80.849643,'Street reference near Haines Street. Listings do not establish property ownership.')
const westLa=west('West Charlotte','LaSalle Street · 2700 block',35.262516,-80.861559,'Reference near Botany Street. A newspaper address alone cannot establish ownership.')
const wood=west('Northwood Estates','Woodvalley Drive · family histories',35.276253,-80.863183,'Woodvalley at Maplegrove Drive. These household histories connect to Beatties Ford businesses and the Brookshire Freeway.')
const shopRow=west('University Park vicinity','Beatties Ford Road · 2200 block',35.265334,-80.854222,'Street reference near Keller Avenue. Advertisements identify locations, not the owners’ race.')
eventAt(bankSouth,1962,'Mechanics & Farmers Bank','Finance','The Carolina Times announced a March 1 opening at Trade Street. A. E. Spears was to direct the Charlotte operation of this Black-owned Durham bank.','The Carolina Times · February 24, 1962',bankOrigin,true)
for(const s of [bankSouth,bankNorth]){
 for(const [d,p] of [['1978-09-28',14],['1979-10-04',8],['1980-06-12',11]]){
  news(s,d,p,'Mechanics & Farmers Bank','Finance',s.address+' · A bank advertisement lists both Beatties Ford branches. The dates are observations of an existing business.',['NCpedia · Black ownership and Durham origins',bankHistory],true)
 }
}
news(la,'1974-01-24',2,'The Charlotte Post','Press','The masthead gives 2315 LaSalle Street as the publication office. Bill Johnson purchased the paper in 1974. The January listing alone does not date that transfer.',['The Post · Johnson family ownership',paperHistory])
news(shopRow,'1974-01-24',6,'Beatties Ford Road Gulf Service','Automotive','2200 Beatties Ford Road · Rev. Levi Wilson advertised as proprietor and manager, with David Simmons as assistant manager.')
for(const [d,p] of [['1974-01-24',8],['1975-06-12',12],['1975-10-02',10],['1976-11-25',10],['1977-03-24',12]])news(keller,d,p,'Givens Florist','Retail','2221 Keller Avenue · The florist used the West Charlotte Drive-In as a nearby landmark in its advertising.')
news(eastLa,'1975-06-12',5,'Walter Strong household','Residents','1800 LaSalle Street · Peggy Strong and Fred Grier Jr. married at the home of Peggy’s parents, Mr. and Mrs. Walter Strong.')
news(eastLa,'1975-06-12',3,'Trojans Social Club','Community','1828 LaSalle Street · Members celebrated paying off the clubhouse mortgage. The club had occupied the building since October 1973.')
news(eat,'1975-06-12',11,'Davis Auto Shop','Automotive','2012 Beatties Ford Road · James E. Davis, an Air Force veteran and mechanic, ran the shop. The same profile places his family in Northwood Estates.')
news(wood,'1975-06-12',11,'James E. and Mamie Louise Davis','Residents','1725 Woodvalley Drive · The Post described their five children and James’s work at Davis Auto Shop on Beatties Ford Road.')
news(church,'1975-06-12',11,'University Park Baptist Church','Religion','The church advertised its location at Keller Avenue and Senior Drive.')
news(la,'1975-10-02',10,'Omnia Gift Shoppe','Retail','2216 LaSalle Street · An advertisement offered home furnishings and antiques.')
const charm=west('West Charlotte','1315 Beatties Ford Road',35.253846,-80.856008,'Corridor reference near Renner Street.')
news(charm,'1976-06-10',12,'Tena’s House of Charm','Personal services','1315 Beatties Ford Road · Salon advertisement.')
news(shopping,'1977-03-24',5,'McDonald’s Furniture Hut','Retail','2127 Beatties Ford Road · The advertisement places the shop inside University Park Shopping Center. The name does not establish a relationship to the nearby cafeteria.')
news(elementary,'1977-03-24',1,'Elizabeth Randolph','Education','A profile recounts nine years as principal of University Park Elementary after teaching at West Charlotte High.')
news(la,'1978-08-24',5,'Young School of Dance','Education','2218½ LaSalle Street · The school advertised classes in the neighborhood.')
news(seniorHomes,'1978-09-28',13,'Norma J. Westmoreland family','Residents','Senior Drive · A sports feature identifies Jerome as Norma J. Westmoreland’s son. The article gives no house number or connection to the Alexander households.')
news(shopRow,'1979-06-14',5,'Peeler’s Portrait Studio','Photography','2224 Beatties Ford Road · The studio advertised photographic services. Johnson C. Smith University preserves James G. Peeler’s collection.',['JCSU · James G. Peeler Collection','https://www.digitalsmith.jcsu.edu/james-g-peeler-collection/'])
news(westLa,'1979-10-04',4,'James Robert Lowery','Residents','2733 LaSalle Street · Address published in a list of names. Length of residence is unknown.')
news(la,'1979-10-04',4,'House of Charles','Personal services','2311 LaSalle Street · A salon advertisement accompanied hair care advice.')
news(north,'1980-06-12',4,'Matador Lounge','Entertainment','2412 Beatties Ford Road · The lounge promoted a Sunday event.')
eventAt(keller,1968,'University Park Medical Center','Health','2301 Keller Avenue · The 1968 directory transcription places dentist Spurgeon W. Webber Jr. here and lists his household with Loretta H. at 915 Condon Street.','1968 directory via McCrorey Heights',houseHistory('915-condon-street'))
keller.records.at(-1)[5].extra=['Webber practice and medical center history',houseHistory('2005-washington-avenue')]
eventAt(offices,1964,'Drayton P. Graham','Health','1230 Beatties Ford Road · A directory transcription connects the physician’s office to the Graham home at 1624 Madison Avenue.','1964 directory via McCrorey Heights',houseHistory('1624-madison-avenue'))
const hughes=houseHistory('1817-madison-avenue')
eventAt(blocks['Van Buren'],1961,'Louis J. and Mary C. Hughes','Residents','1605 Van Buren Avenue · Louis was Morgan School’s principal and Mary taught at West Charlotte High.','1961 listing via McCrorey Heights',hughes)
eventAt(blocks.Madison,1968,'Hughes family relocation','Residents','1817 Madison Avenue · Morris Gillespie had the Hughes home moved here from 1605 Van Buren for freeway construction. The Hughes family went to Woodvalley Drive.','McCrorey Heights · property history',hughes)
eventAt(wood,1981,'Louis J. and Mary C. Hughes','Residents','1700 Woodvalley Drive · The 1981 directory records the family here after displacement from Van Buren Avenue. This is a confirmation year, not a move date.','1981 directory via McCrorey Heights',hughes)

eventAt(blocks.Madison,1981,'Morris G. Gillespie','Residents','1817 Madison Avenue · The directory records Gillespie in the relocated house.','1981 directory via McCrorey Heights',hughes)
