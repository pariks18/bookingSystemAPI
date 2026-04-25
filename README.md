Assignment Booking Systme API

A backend system api which allows admin to create services and slots , and user to book them.

Features:
-->user authorization and authentication
-->only admin can create service and slots and fetch them
-->prevent overbooking using atomic transaction.
-->no user can book a slot more than once.

TechStack:
-->Node.js
-->Express.js
-->MongoDB
-->Mongoose

Folder Structure:(MVC architecture is used):
-->BackendAPI
  -->config/
  -->controllers(handles logic)/
  -->models(store schema)/
  -->routes/
  -->scripts(helper scripts)/
  -->server.js

Installation Steps
-->Clone the repo
    git clone https://github.com/pariks18/bookingSystemAPI.git
-->Install dependencies
    npm install
-->create an .env file and add: 
   PORT=3000
   MONGO_URI=mongodb+srv://parikshit2605:golepariks1818@cluster0.mttmyiu.mongodb.net/BOOKINGAPI?appName=Cluster0
   JWT_SECRET=secretkey123
-->helper scripts
   npm run create-admin
-->Run the server
    npm start 

-->Postman 
    Upload the postman/BookingSystemAPI.postman_collection.json file in Postman

-->API endpoints
  -->Create Service
  POST /api/services 
  Requsest Body: {name: name,
                 slotDuration: slotDuration,
                  startTime: startTime,
                  endTime: endTime,
                  price: price,
                  maxBookingsPerSlot: maxBookingsPerSlot}
  -->Create Slot
  POST /api/slots/registerSlot
  Request Body:  {serviceID: serviceID,
                  date: date,
                 startTime: startTime,
                 endTime: endTime,
                  bookingCount: 0}
          > The date must be in ISO format.
                  
  -->Get Slot for a Date and Service
  GET /api/slots/services
  Request Body: {serviceID: serviceID,
                date: date}
                
  -->Booking a Slot for a service
  POST /api/bookings
  Request Body: {slotID: slotID,
                userID: userID}
  -->Booking of a user
  GET api/bookings/user/:userid
  
  -->fetch booking by ID
  GET api/bookings/:id
  
  -->cancel Booking
  DELETE api/bookings/:id

  -->Example request
  POST /api/services 
  Requsest Body: 
  {
  "name": "Doctor Consultation",
  "slotDuration": 30,
  "startTime": "09:00",
  "endTime": "17:00",
  "price": 500,
  "maxBookingsPerSlot": 3
}
  
-->Database Models
  -->USer
    -firstName --> User’s first name
    lastName -->User’s last name
    email --> Unique email (used for login)
    password -->Hashed password using bcrypt
    role -> Defines access (user or admin)
   
  -->Service
    name --> Service name
    slotDuration --> Duration of each slot (in minutes)
    startTime --> Service start time (e.g., 09:00)
    endTime --> Service end time (e.g., 17:00)
    price --> Cost per booking
    maxBookingsPerSlot --> Max users per slot
  
  -->Slot
    serviceID --> Reference to Service
    date --> Date of slot (ISO format)
    startTime --> Slot start time
    endTime --> Slot end time
    bookingCount --> Number of bookings in this slot
  
  -->booking
    user --> Reference to User
    slot --> Reference to Slot
    service --> Reference to Service


--> Future Improvments
  --> function to generate slots automatically between start time and end time of service.
  --> payment integration
  --> dynamic and attractive frontend

Parikshit Gole
  


