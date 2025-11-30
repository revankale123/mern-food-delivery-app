import React, { useContext } from 'react'
import './FoodDisplay.css'
import { StoreContext } from '../context/StoreContext'
import FoodItem from '../FoodItem/FoodItem'

const FoodDisplay = ({ category }) => {

  const { food_list } = useContext(StoreContext);
 //  console.log("FOOD LIST:", food_list);                 // ⬅ ADD
 // console.log("SELECTED MENU CATEGORY:", category);  


  return (
    <div className='food-display' id='food-display'>
      <h2>Top dishes near you</h2>

      <div className="food-display-list">
        {food_list.map((item, index) => {
          //image value
 // console.log("IMAGE VALUE:", item.image);

            // ADD LOGS HERE ⬇⬇⬇
   // console.log("MENU CATEGORY:", category);
   // console.log("FOOD CATEGORY:", item.category);

          // ⭐ FIX: match category safely
         if (
  category === 'All' ||
  item.category?.toLowerCase().trim().includes(category.toLowerCase().trim())
) {
            return (
              <FoodItem
                key={item._id}
                id={item._id}
                name={item.name}
                description={item.description}
                price={item.price}
                image={item.image}
              />
            )
          }

          return null;

        })}
      </div>

    </div>
  )
}

export default FoodDisplay
