const sites=city.sites
const entry=(s,y,p,n,k,d)=>s.records.push([n,k,d,p,y])
const site=(area,address,xy,ref)=>{const s={area,address,xy,ref,records:[]};sites.push(s);return s}
entry(sites[0],1939,753,'Room 12 · Vacant','Commerce','The street guide lists no occupant.')
entry(sites[0],1940,332,'Eric L. Hercules','Press','Director of Hercules News Service, which distributed releases to Black publications.')
entry(sites[0],1945,886,'County Home Demonstration Agent','Public service','Room 12. The preceding edition in this selection placed the news service here.')
for(const [y,p] of [[1939,753],[1945,886]]){
 entry(sites[0],y,p,'Albert J. Williams','Health','Dentist · Rooms 1, 3 and 5')
 entry(sites[0],y,p,'J. Frank Martin','Health','Dentist · Rooms 8 and 10')
 entry(sites[0],y,p,'Winston Mutual Life Insurance Co.','Finance','Rooms 13 and 15')
}
entry(sites[1],1925,430,'Grace A.M.E. Zion Church','Religion','South Brevard near Third · Rev. R. T. Mitchell, pastor. The pin is a building reference.')
entry(sites[1],1939,259,'Grace A.M.E. Zion Church','Religion','Rev. Thomas F. Roberts, pastor.')
entry(sites[1],1945,886,'Grace A.M.E. Zion Church','Religion','The street guide gives a range of 219–223 South Brevard.')
entry(sites[3],1939,739,'Second Ward High School','Education','School listing on South Alexander.')
sites[3].xy=[35.2194,-80.841];sites[3].ref='Approximate corridor between Fourth and former Stonewall. School footprint unresolved.'
const hospital=site('Third Ward','411 W. Hill Street')
for(const [y,p] of [[1932,779],[1939,995],[1945,828]])entry(hospital,y,p,'Good Samaritan Hospital','Health','Hospital listing in the classified directory. Historical address only.')
const tate=site('Center City','South College Street',[35.226243,-80.841973],'Reference intersection at Trade. Shop numbers differ between editions.')
entry(tate,1925,1117,'Tate’s Barber Shop','Personal services','7 S. College in the classified list. Check the scan before comparing numbering.')
entry(tate,1925,975,'Thad L. Tate','Residents','Listed with Mary and Tate’s Barber Shop. Home at 504 E. Seventh.')
entry(tate,1932,610,'Thad L. Tate','Personal services','Barber at 108 S. College.')
entry(tate,1940,689,'Thaddeus L. Tate','Personal services','Named with Tate’s Barber Shop in the alphabetical directory.')
const alex=site('Brooklyn · Second Ward','South Alexander · 300 block',[35.22066,-80.83916],'Approximate block along the former street grid. Select a house number to compare entries.')
const homes=[
[304,'Major Orr','Major Orr','Major Orr'],[307,'Saml Wallace','Robt Erwin','Robt Erwin'],[308,'Wm L. Mitchell','Wm L. Mitchell','Wm L. Mitchell'],[309,'Sylvester Erwin','Sylvester Erwin','Sylvester Erwin'],[310,'Osceola C. Teague','Delia Crawford'],[312,'Georgia Hunt','Clement T. Aiken','Jas Wright'],[314,'Jas Austin','Jas Austin','Robt Young'],[315,'Lizzie Peterson','Lizzie Peterson'],[316,'Claude Boyd','Claude Boyd'],[317,'Richd Wise','Wm Johnson'],[319,'Henry McCullough','Viola McCullough'],[320,'Elvira Rudisill','Elvira Rudisill'],[323,'Saml Richardson','Saml Richardson'],[326,'Young Belk','Young Belk'],[327,'Price Wilson','Geneva Williams'],[329,'Mary J. Phifer','Mary J. Phifer'],[331,'Lizzie Blanton','Lizzie Blanton']]
for(const [number,...names] of homes)names.forEach((name,i)=>entry(alex,[1939,1940,1945][i],[739,785,871][i],name,'Residents',number+' S. Alexander'+(name==='Delia Crawford'?' · hairdresser':'')))
const cherry=site('Cherry','Cherry Street · 100 block',[35.214788,-80.832022],'Street reference at East Third. The directory starts Cherry Street at East Fourth.')
for(const [num,name] of [[112,'Ada Clark'],[116,'Sarah Brown'],[124,'Wm Ardrey'],[126,'Fred Sasportas'],[128,'Otis Rakestraw'],[130,'Jos Reed'],[132,'Preston Brice'],[136,'Oscar Hair']])entry(cherry,1940,807,name,'Residents',num+' Cherry Street')
const oak=site('Greenville history','Oaklawn Avenue',[35.245464,-80.836348],'Corridor reference at Statesville Avenue. Neither shop parcel has been placed.')
entry(oak,2007,2,'Oaklawn Barber Shop','Personal services','The Charlotte Post recalled a 1940 opening at 919 Oaklawn Avenue and a move to 1219 Oaklawn during urban renewal. The year here is the publication year.')
