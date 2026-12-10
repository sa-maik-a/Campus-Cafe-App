Part B: Where Should the Cafe Keep Its Data? 
Introduction
In Part A, we created a cafe menu inside the code. But a real application needs a database to save its information. A database stores information so the app can use it later.
There are two types of databases:
•	Local database: Saves information on the mobile phone.
•	Cloud database: Saves information on the internet so it can be accessed from different devices.

Q4. Know Your Databases 
Question: Choose two local databases and two cloud databases. Compare them according to storage structure, type of data, offline support, ideal use and scalability.
The comparison table:

Database	            Storage structure	          Data it handles best	           Offline support	                        Ideal use case	                    Scalability
AsyncStorage (Local)	Key-value pairs	             Simple text and JSON 	         Works without internet     	       Saving favourites and settings    Limited by phone storage
SQLite (Local)	        Tables and rows	             Structured information	         Fully works offline	               Shopping carts and records	     Suitable for mobile applications
Supabase (Cloud)	    SQL tables and rows	         Structured relational data	     Requires internet for cloud access	   Orders and user accounts	         Scales with database resources
Firebase Firestore      Collections and documents	 Flexible JSON-like data	     Supports offline data caching	       Menu and real-time updates	     Automatically scales with demand
    (Cloud)

Easy explanation of each database:
1.	AsyncStorage: Saves small amounts of information on the phone, such as favourite food items. It uses key-value pairs and works without internet.
2.	SQLite: Saves information in tables and rows. It is useful for storing shopping carts and works offline.
3.	Supabase: Is an online database that uses SQL tables. It is useful for storing orders and managing student accounts.
4.	Firebase Firestore: Is an online database that stores information in collections and documents. It supports offline access and synchronizes changes when the internet returns.
Official documentation:
•	AsyncStorage: Official Documentation:   GitHub+1
•	SQLite: Official Documentation:  Expo documentation
•	Supabase: Official Documentation:  Supabase Docs
•	Firebase Firestore: Official Documentation:   Firebase+1

Q5. Decide for the Cafe 
Question: Choose one of the four databases for each of the five types of data and give one reason for each choice.
The cafe needs to save five types of information. I would choose the following databases:
       Data	                         Selected database	                             Reason
a) Menu and prices	                Firebase Firestore	             The owner can update menu prices online.
b) Student's favourite items	       AsyncStorage	                 Favourites are saved on the student's phone.
c) Shopping cart	                     SQLite	                     It saves cart items locally and works offline.
d) Confirmed orders	                    Supabase	                 Staff can access and manage orders online.
e) Student's login session	            Supabase	                 It provides authentication and manages student accounts.

Easy explanation:
•	Menu and prices: Firestore allows the owner to update food prices and menu items.
•	Favourites: AsyncStorage saves favourite items on the student's phone.
•	Shopping cart: SQLite saves selected items even without internet.
•	Confirmed orders: Supabase allows cafe staff to view and manage orders.
•	Login session: Supabase helps students sign in and manage their accounts.

What happens if the cafe's internet is down for one hour?
Question: Explain which of the five types of data will still work and which will stop working.
If the internet stops working, the app will behave like this:
   
    Data	                             Will it work?                              	Explanation
Menu and prices	                           Partially	            Previously saved menu data can be displayed from Firestore's cache.
Favourite items	                              Yes	                AsyncStorage saves favourites on the phone.
Shopping cart	                              Yes	                SQLite works without an internet connection.
Confirmed orders	                          No	                Supabase needs internet to send new orders to the cloud.
Login session	                           Partially	            An existing saved session may remain available, but new login and server verification need internet.

Change one database of choice to improve offline support.
I would change the database for confirmed orders from Supabase to Firebase Firestore.
Reason:
1.	Firestore supports offline data storage.
2.	Students can create orders without an internet connection.
3.	Orders are saved locally while the internet is unavailable.
4.	When the internet returns, orders automatically synchronize with the cloud.
5.	Cafe staff can access the synchronized orders.

Therefore, changing confirmed orders to Firestore allows students to place orders even when the internet is unavailable.
Note: Orders created offline remain pending until synchronization. Cafe staff cannot see them as confirmed cloud orders until the internet returns. Firbase

Final conclusion:
The Campus Cafe app uses both local and cloud databases. AsyncStorage and SQLite save information on the phone, while Supabase and Firebase Firestore save information online. Using Firebase Firestore for confirmed orders also improves offline support.
