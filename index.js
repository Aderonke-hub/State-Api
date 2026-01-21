const express = require('express');
const app = express();
const port = 4000;

let allStates = [
 {
    id: 1,
    stateName: "Oyo",
    capital : "Ibadan",
    Governor: "Seyi Makinde",
    Population: "7 million"
 },
 {
    id: 2,
    stateName: "Abia",
    capital : "Umuahia",
    Governor: "Okezie Ikpeazu",
    Population: "2.5 million"
 },
 {
    id: 3,
    stateName: "Lagos",
    capital : "Ikeja",
    Governor: "Sanwo Olu",
    Population: "22 million"
 },
 {
    id: 4,
    stateName: "Adamawa",
    capital : "Yola",
    Governor: "Ahmadu Uba",
    Population: "3 million"
 },
 {
    id: 5,
    stateName: "Akwa Ibom",
    capital : "Uyo",
    Governor: "Udoma Udo",
    Population: "4 million"
 },
 {
    id: 6,
    stateName: "Anambra",
    capital : "Awka",
    Governor: "Chukwuma Soludo",
    Population: "4 million"
 },
 {
    id: 7,
    stateName: "Plateau",
    capital : "Jos",
    Governor: "Caleb Mutfwang",
    Population: "2.2 million"
 },
 {
    id: 8,
    stateName: "Delta",
    capital : "Asaba",
    Governor: "Sherrif Oborevwori",
    Population: "7 million"
 },
 {
    id: 9,
    stateName: "Rivers",
    capital : "Port Harcourt",
    Governor: "Siminalayi Fubara",
    Population: "2.5 million"
 },
 {
    id: 10,
    stateName: "Bauchi",
    capital : "Bauchi",
    Governor: "Bala Muhammad",
    Population: "2 million"
 },
 {
    id: 11,
    stateName: "Enugu",
    capital : "Enugu",
    Governor: "Peter Mibah",
    Population: "1.5 million"
 },
 {
    id: 12,
    stateName: "IMO",
    capital : "Owerri",
    Governor: "Hope Uzodinma",
    Population: "1 million"
 },
 {
    id: 13,
    stateName: "Kaduna",
    capital : "Kaduna",
    Governor: "Uba Sani",
    Population: "1.2 million"
 },
 {
    id: 14,
    stateName: "Kwara",
    capital : "Ilorin",
    Governor: "AbdulRahman AbdulRazaq",
    Population: "1.3 million"
 },
 {
    id: 15,
    stateName: "Nassarawa",
    capital : "lafia",
    Governor: "Abdullahi Sule",
    Population: "3.5 million"
 },
 {
    id: 16,
    stateName: "Ondo",
    capital : "Akure",
    Governor: "Lucky Aiyedatiwa",
    Population: "1.1 million"
 },
 {
    id: 17,
    stateName: "Yobe",
    capital : "Damaturu",
    Governor: "Mai Mala Buni",
    Population: "1.6 million"
 },
 {
    id: 18,
    stateName: "Sokoto",
    capital : "Sokoto",
    Governor: "Ahmad Aliyu",
    Population: "2.8 million"
 },
 {
    id: 19,
    stateName: "Osun",
    capital : "Osogbo",
    Governor: "Ademola Adeleke",
    Population: "3.3 million"
 },
 {
    id: 20,
    stateName: "FCT",
    capital : "Abuja",
    Governor: "Nyesom Wike",
    Population: "3.7 million"
 },
]


  app.get("/", (req, res)=>{
    res.send(allStates)
  } )
  app.get("/good", (req, res) => {
  res.render("index", { status: "Light is ON 💡" });
});

app.listen(port,(err)=>{
    if (err) {
        console.log("Error occurred while starting the server",err);
    } else {
        console.log("App is running on port 4000");
    }
})