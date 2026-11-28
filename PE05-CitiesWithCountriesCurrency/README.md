# Input:
1. The Cities with Countries and Currency application enables users to input data via two distinct screens: AddCity and AddCountry. 
2. In the AddCity tab, users enter a city name along with its corresponding country. 
3. In the AddCountry tab, users input the country name and its corresponding currency. 
4. Both versions include text input fields and a submit button. 
5. Users are required to enter values for both fields before they can submit the information. 

# Process:
1. The application was built using React Native, Expo, and React Navigation. 
2. The bottom tab navigator oversees four distinct screens: Cities, AddCity, Countries, and AddCountry. 
3. React's useState hook manages city and country data using distinct arrays. 
4. Upon receiving valid user input, the application generates an object with a unique identifier and updates the associated array. 
5. The application automatically refreshes the displayed lists whenever the state changes. 

# Output:
1. The Cities tab shows the saved city names and their corresponding countries. 
2. The Countries tab shows the saved country names and currencies. If no records are found, a suitable message will be displayed
3. Users can switch between all four tabs to add and view information. 
4. The application operates within a web browser via Expo Web.