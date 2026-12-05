# Input:
1. The application enables users to input city names, country names, and currency details via text fields. 
2. Users can add cities and countries by using the AddCity and AddCountry tabs, respectively. 
3. On the Country screen, users can add currencies, input currency details, and specify whether each currency is utilized in the selected country. 
4. Users also engage with lists and navigation buttons to select records and transition between screens. 

# Process:
1. The application leverages React Native components and React Hooks for data management. 
2. The useState hook is used to store cities, countries, and currencies in memory. 
3. Upon user submission, event handlers validate the input and then update the application's state. 
4. React Navigation offers four bottom tabs and implements stack-based navigation for transitions between Cities and between Countries. 
5. The chosen country dictates which currency details are shown. 

# Output:
1. The application presents lists of cities and countries, individual details, and currency information. 
2. Users can determine whether each currency is in use or not. 
3. The interface displays updated records instantly. 