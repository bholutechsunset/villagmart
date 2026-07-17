

// components/home/Categorie
import "animate.css";

import {

  Apple,

  Beef,

  Candy,

  CookingPot,

  Milk,

  Package,

  ShoppingBasket,

  Sparkles,

} from "lucide-react";



interface Category {

  id: number;

  name: string;

  description: string;

  icon: React.ReactNode;

  color: string;

}



const categories: Category[] = [

  {

    id: 1,

    name: "Groceries",

    description: "Daily essentials",

    icon: <ShoppingBasket size={32} />,

    color: "bg-green-100 text-green-600",

  },

  {

    id: 2,

    name: "Vegetables",

    description: "Fresh from farms",

    icon: <Sparkles size={32} />,

    color: "bg-emerald-100 text-emerald-600",

  },

  {

    id: 3,

    name: "Fruits",

    description: "Seasonal fruits",

    icon: <Apple size={32} />,

    color: "bg-orange-100 text-orange-600",

  },

  {

    id: 4,

    name: "Dairy",

    description: "Milk & products",

    icon: <Milk size={32} />,

    color: "bg-blue-100 text-blue-600",

  },

  {

    id: 5,

    name: "Bakery",

    description: "Fresh bakery",

    icon: <Candy size={32} />,

    color: "bg-pink-100 text-pink-600",

  },

  {

    id: 6,

    name: "Meat",

    description: "Fresh meat",

    icon: <Beef size={32} />,

    color: "bg-red-100 text-red-600",

  },

  {

    id: 7,

    name: "Kitchen",

    description: "Cooking items",

    icon: <CookingPot size={32} />,

    color: "bg-yellow-100 text-yellow-600",

  },

  {

    id: 8,

    name: "Essentials",

    description: "Household products",

    icon: <Package size={32} />,

    color: "bg-purple-100 text-purple-600",

  },

];



const Categories = () => {

  return (

    <section className="bg-white py-16">

      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* Heading */}

        <div className="animate__animated animate__fadeInUp mb-12 text-center">

          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">

            Shop By Category

          </span>



          <h2 className="mt-5 text-3xl font-extrabold text-gray-900 md:text-5xl">

            Explore Popular Categories

          </h2>



          <p className="mx-auto mt-4 max-w-2xl text-gray-600">

            Browse products from trusted local stores and discover everything

            you need in one place.

          </p>

        </div>



        {/* Categories Grid */}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {categories.map((category) => (

            <button

              key={category.id}

              onClick={() => console.log(category)}

              className="animate__animated animate__fadeInUp group rounded-3xl border border-gray-200 bg-white p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-green-500 hover:shadow-xl"

            >

              <div

                className={`flex h-16 w-16 items-center justify-center rounded-2xl ${category.color}`}

              >

                {category.icon}

              </div>



              <h3 className="mt-6 text-xl font-bold text-gray-900 transition group-hover:text-green-600">

                {category.name}

              </h3>



              <p className="mt-2 text-sm text-gray-500">

                {category.description}

              </p>



              <div className="mt-6 inline-flex items-center rounded-lg bg-green-50 px-4 py-2 text-sm font-semibold text-green-600 transition group-hover:bg-green-600 group-hover:text-white">

                Explore

              </div>

            </button>

          ))}

        </div>

      </div>

    </section>

  );

};



export default Categories;

