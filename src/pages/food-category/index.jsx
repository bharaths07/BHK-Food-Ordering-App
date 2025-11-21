import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import CategoryHeader from './components/CategoryHeader';
import FilterPanel from './components/FilterPanel';
import SortControls from './components/SortControls';
import FoodGrid from './components/FoodGrid';
import Pagination from './components/Pagination';

const FoodCategory = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const categoryParam = searchParams?.get('category') || 'biryani';

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('popularity');
  const [filters, setFilters] = useState({
    priceRange: 'all',
    spiceLevel: [],
    prepTime: [],
    dietary: []
  });

  const itemsPerPage = 9;

  const categoryData = {
    biryani: {
      name: "Biryani Varieties",
      description: "Authentic aromatic biryanis crafted with premium basmati rice, tender meat, and traditional spices. Each biryani is slow-cooked to perfection using the dum method.",
      items: [
      {
        id: 1,
        name: "Hyderabadi Chicken Biryani",
        description: "Fragrant basmati rice layered with succulent chicken pieces, aromatic spices, and saffron. Served with raita and salan.",
        price: 299,
        originalPrice: 349,
        image: "https://images.unsplash.com/photo-1716550781939-beb7d7247aae",
        imageAlt: "Steaming plate of golden Hyderabadi chicken biryani garnished with fried onions and fresh mint leaves in traditional copper vessel",
        rating: 4.8,
        reviews: 1247,
        prepTime: 35,
        spiceLevel: 2,
        ingredients: ["Basmati Rice", "Chicken", "Saffron", "Yogurt", "Spices"],
        dietary: ["halal", "high-protein"],
        badge: "Bestseller",
        isNew: false,
        discount: 14
      },
      {
        id: 2,
        name: "Mutton Dum Biryani",
        description: "Premium mutton pieces slow-cooked with aged basmati rice in traditional dum style. Rich, flavorful, and aromatic.",
        price: 399,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1680359870819-22556317ce22",
        imageAlt: "Authentic mutton dum biryani served in earthen pot with tender meat pieces visible among fragrant rice grains and whole spices",
        rating: 4.9,
        reviews: 892,
        prepTime: 45,
        spiceLevel: 3,
        ingredients: ["Mutton", "Basmati Rice", "Ghee", "Kewra", "Mint"],
        dietary: ["halal"],
        badge: "Chef\'s Special",
        isNew: false,
        discount: null
      },
      {
        id: 3,
        name: "Prawns Biryani",
        description: "Fresh prawns marinated in coastal spices, layered with aromatic rice. A seafood lover's delight with tangy flavors.",
        price: 349,
        originalPrice: 399,
        image: "https://images.unsplash.com/photo-1604053569581-5e485e78a074",
        imageAlt: "Colorful prawns biryani with large pink prawns arranged on top of yellow turmeric-infused rice with curry leaves",
        rating: 4.7,
        reviews: 634,
        prepTime: 30,
        spiceLevel: 2,
        ingredients: ["Prawns", "Rice", "Coconut", "Curry Leaves", "Tamarind"],
        dietary: ["high-protein"],
        badge: null,
        isNew: true,
        discount: 13
      },
      {
        id: 4,
        name: "Egg Biryani",
        description: "Boiled eggs cooked with fragrant spices and layered with basmati rice. Perfect vegetarian protein option.",
        price: 199,
        originalPrice: 229,
        image: "https://images.unsplash.com/photo-1666911477955-9802dcfe4b74",
        imageAlt: "Egg biryani with halved boiled eggs showing golden yolks placed on bed of spiced rice with caramelized onions",
        rating: 4.5,
        reviews: 521,
        prepTime: 25,
        spiceLevel: 1,
        ingredients: ["Eggs", "Basmati Rice", "Onions", "Tomatoes", "Spices"],
        dietary: ["high-protein"],
        badge: "Budget Friendly",
        isNew: false,
        discount: 13
      },
      {
        id: 5,
        name: "Kolkata Biryani",
        description: "Unique style biryani with subtle flavors, featuring potato and egg along with tender meat pieces.",
        price: 279,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1666911484344-03d18be88e28",
        imageAlt: "Traditional Kolkata biryani with visible potato chunks and egg pieces mixed with lightly spiced rice in white serving bowl",
        rating: 4.6,
        reviews: 445,
        prepTime: 35,
        spiceLevel: 1,
        ingredients: ["Chicken", "Potato", "Egg", "Rice", "Rose Water"],
        dietary: ["halal"],
        badge: null,
        isNew: false,
        discount: null
      },
      {
        id: 6,
        name: "Lucknowi Biryani",
        description: "Awadhi-style biryani with aromatic spices and tender meat cooked in rich gravy. Mild yet flavorful.",
        price: 329,
        originalPrice: 379,
        image: "https://images.unsplash.com/photo-1708782345014-db93ddd5608f",
        imageAlt: "Elegant Lucknowi biryani presentation with white rice grains mixed with golden meat pieces garnished with silver leaf",
        rating: 4.8,
        reviews: 678,
        prepTime: 40,
        spiceLevel: 1,
        ingredients: ["Mutton", "Basmati Rice", "Saffron", "Kewra", "Cashews"],
        dietary: ["halal"],
        badge: "Premium",
        isNew: false,
        discount: 13
      },
      {
        id: 7,
        name: "Thalassery Biryani",
        description: "Kerala-style biryani with unique Malabar spices and short-grain rice. Distinct coastal flavors.",
        price: 319,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1577110632782-397c0dea76b4",
        imageAlt: "Thalassery biryani with short grain rice and chicken pieces garnished with fried cashews and raisins on banana leaf",
        rating: 4.7,
        reviews: 389,
        prepTime: 35,
        spiceLevel: 2,
        ingredients: ["Chicken", "Jeerakasala Rice", "Fennel", "Ghee", "Coconut"],
        dietary: ["halal"],
        badge: null,
        isNew: true,
        discount: null
      },
      {
        id: 8,
        name: "Ambur Biryani",
        description: "Tamil Nadu specialty with seeraga samba rice and unique spice blend. Tangy and aromatic.",
        price: 289,
        originalPrice: 329,
        image: "https://images.unsplash.com/photo-1691171047312-d809eccef46d",
        imageAlt: "Ambur biryani served in traditional brass vessel with small grain rice and meat pieces topped with coriander leaves",
        rating: 4.6,
        reviews: 412,
        prepTime: 30,
        spiceLevel: 2,
        ingredients: ["Mutton", "Seeraga Samba", "Curd", "Mint", "Coriander"],
        dietary: ["halal"],
        badge: null,
        isNew: false,
        discount: 12
      },
      {
        id: 9,
        name: "Dindigul Biryani",
        description: "Spicy South Indian biryani with small cubes of meat and aromatic jeera samba rice.",
        price: 299,
        originalPrice: null,
        image: "https://img.rocket.new/generatedImages/rocket_gen_img_11028aee9-1763713362792.png",
        imageAlt: "Dindigul biryani with small meat cubes visible in dark brown gravy mixed with short grain rice and green chilies",
        rating: 4.7,
        reviews: 356,
        prepTime: 35,
        spiceLevel: 3,
        ingredients: ["Chicken", "Jeera Samba", "Pepper", "Curd", "Lemon"],
        dietary: ["halal", "high-protein"],
        badge: null,
        isNew: false,
        discount: null
      },
      {
        id: 10,
        name: "Memoni Biryani",
        description: "Rich and spicy biryani from Gujarat with unique blend of spices and yogurt-based marinade.",
        price: 339,
        originalPrice: 389,
        image: "https://img.rocket.new/generatedImages/rocket_gen_img_1146088d1-1763713364151.png",
        imageAlt: "Memoni biryani with rich red-brown colored rice and large meat pieces garnished with fried onions and boiled eggs",
        rating: 4.8,
        reviews: 298,
        prepTime: 40,
        spiceLevel: 3,
        ingredients: ["Mutton", "Basmati Rice", "Yogurt", "Dried Plums", "Spices"],
        dietary: ["halal"],
        badge: "Spicy Special",
        isNew: true,
        discount: 13
      },
      {
        id: 11,
        name: "Kalyani Biryani",
        description: "Buffalo meat biryani with small cubes and unique spice mix. Popular in Telangana region.",
        price: 269,
        originalPrice: 299,
        image: "https://img.rocket.new/generatedImages/rocket_gen_img_1a8b76e9f-1763713362767.png",
        imageAlt: "Kalyani biryani with small buffalo meat cubes in spicy gravy mixed with basmati rice and garnished with mint",
        rating: 4.5,
        reviews: 267,
        prepTime: 35,
        spiceLevel: 2,
        ingredients: ["Buffalo Meat", "Rice", "Onions", "Tomatoes", "Spices"],
        dietary: ["halal", "high-protein"],
        badge: null,
        isNew: false,
        discount: 10
      },
      {
        id: 12,
        name: "Sindhi Biryani",
        description: "Spicy and tangy biryani with potatoes, tomatoes, and aromatic spices. Rich in flavors.",
        price: 309,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1708337883268-c3c2c77e127e",
        imageAlt: "Sindhi biryani with visible potato chunks and tomato pieces mixed with yellow rice and garnished with green chilies",
        rating: 4.6,
        reviews: 334,
        prepTime: 35,
        spiceLevel: 3,
        ingredients: ["Chicken", "Potatoes", "Tomatoes", "Rice", "Yogurt"],
        dietary: ["halal"],
        badge: null,
        isNew: false,
        discount: null
      }]

    },
    kebabs: {
      name: "Kebabs & Starters",
      description: "Succulent kebabs and appetizers grilled to perfection with authentic spices and marinades. Perfect starters for any meal.",
      items: [
      {
        id: 13,
        name: "Chicken Seekh Kebab",
        description: "Minced chicken mixed with aromatic spices, shaped on skewers and grilled. Served with mint chutney.",
        price: 249,
        originalPrice: 279,
        image: "https://images.unsplash.com/photo-1680359938694-e9a7699621a7",
        imageAlt: "Golden brown chicken seekh kebabs on metal skewers with char marks served on white plate with green mint chutney",
        rating: 4.7,
        reviews: 892,
        prepTime: 20,
        spiceLevel: 2,
        ingredients: ["Chicken Mince", "Onions", "Ginger", "Garlic", "Spices"],
        dietary: ["halal", "high-protein", "low-carb"],
        badge: "Bestseller",
        isNew: false,
        discount: 11
      },
      {
        id: 14,
        name: "Mutton Galouti Kebab",
        description: "Melt-in-mouth mutton kebabs from Lucknow with over 50 spices. Incredibly soft and flavorful.",
        price: 329,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1626431073203-b871834039c3",
        imageAlt: "Soft round galouti kebabs with smooth texture arranged on decorative plate garnished with onion rings and lemon wedges",
        rating: 4.9,
        reviews: 567,
        prepTime: 15,
        spiceLevel: 1,
        ingredients: ["Mutton", "Papaya", "Spices", "Ghee", "Rose Water"],
        dietary: ["halal"],
        badge: "Chef\'s Special",
        isNew: false,
        discount: null
      },
      {
        id: 15,
        name: "Tandoori Chicken",
        description: "Classic chicken marinated in yogurt and spices, cooked in tandoor. Smoky and juicy.",
        price: 279,
        originalPrice: 319,
        image: "https://images.unsplash.com/photo-1697155836250-e3ba3a24fbd5",
        imageAlt: "Red tandoori chicken pieces with charred edges on wooden board with lemon slices and onion rings",
        rating: 4.8,
        reviews: 1123,
        prepTime: 25,
        spiceLevel: 2,
        ingredients: ["Chicken", "Yogurt", "Tandoori Masala", "Lemon", "Ginger"],
        dietary: ["halal", "high-protein"],
        badge: "Popular",
        isNew: false,
        discount: 13
      },
      {
        id: 16,
        name: "Chicken Tikka",
        description: "Boneless chicken chunks marinated and grilled. Perfect appetizer with smoky flavor.",
        price: 259,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1626323109252-0adb3b46692b",
        imageAlt: "Orange-red chicken tikka cubes with grill marks arranged on skewers with bell peppers and onions",
        rating: 4.7,
        reviews: 945,
        prepTime: 20,
        spiceLevel: 2,
        ingredients: ["Chicken", "Yogurt", "Tikka Masala", "Cream", "Spices"],
        dietary: ["halal", "high-protein"],
        badge: null,
        isNew: false,
        discount: null
      },
      {
        id: 17,
        name: "Mutton Boti Kebab",
        description: "Tender mutton pieces marinated overnight and grilled. Rich and succulent.",
        price: 349,
        originalPrice: 399,
        image: "https://images.unsplash.com/photo-1638807273289-0f1014ca3cfa",
        imageAlt: "Charred mutton boti kebab pieces on metal skewers with visible spice coating and grill marks",
        rating: 4.8,
        reviews: 678,
        prepTime: 25,
        spiceLevel: 2,
        ingredients: ["Mutton", "Yogurt", "Raw Papaya", "Spices", "Mustard Oil"],
        dietary: ["halal", "high-protein"],
        badge: "Premium",
        isNew: false,
        discount: 13
      },
      {
        id: 18,
        name: "Chicken Malai Tikka",
        description: "Creamy chicken tikka marinated in cheese and cream. Mild and delicious.",
        price: 269,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1666001120694-3ebe8fd207be",
        imageAlt: "White creamy chicken malai tikka pieces with light char marks served with green chutney and salad",
        rating: 4.6,
        reviews: 823,
        prepTime: 20,
        spiceLevel: 1,
        ingredients: ["Chicken", "Cream", "Cheese", "Cardamom", "White Pepper"],
        dietary: ["halal"],
        badge: null,
        isNew: true,
        discount: null
      },
      {
        id: 19,
        name: "Reshmi Kebab",
        description: "Silky smooth chicken kebabs with delicate spices. Incredibly tender and flavorful.",
        price: 279,
        originalPrice: 309,
        image: "https://img.rocket.new/generatedImages/rocket_gen_img_1355b18f6-1763713364295.png",
        imageAlt: "Soft white reshmi kebabs on skewers with smooth texture garnished with coriander and served with yogurt dip",
        rating: 4.7,
        reviews: 534,
        prepTime: 20,
        spiceLevel: 1,
        ingredients: ["Chicken", "Cream", "Egg White", "Cashew", "Spices"],
        dietary: ["halal", "high-protein"],
        badge: null,
        isNew: false,
        discount: 10
      },
      {
        id: 20,
        name: "Chicken Hariyali Kebab",
        description: "Green chicken kebabs marinated with mint and coriander. Fresh and aromatic.",
        price: 259,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1708783741187-ff1d081d87da",
        imageAlt: "Green colored hariyali kebabs with visible herb coating on wooden platter with mint leaves garnish",
        rating: 4.6,
        reviews: 467,
        prepTime: 20,
        spiceLevel: 2,
        ingredients: ["Chicken", "Mint", "Coriander", "Green Chili", "Yogurt"],
        dietary: ["halal", "high-protein"],
        badge: null,
        isNew: true,
        discount: null
      }]

    },
    curries: {
      name: "Curries & Gravies",
      description: "Rich and flavorful curries prepared with authentic spices and slow-cooking techniques. Perfect with rice or bread.",
      items: [
      {
        id: 21,
        name: "Butter Chicken",
        description: "Creamy tomato-based curry with tender chicken pieces. Rich, mild, and absolutely delicious.",
        price: 279,
        originalPrice: 319,
        image: "https://images.unsplash.com/photo-1717100468069-333fe350a81b",
        imageAlt: "Creamy orange butter chicken curry in black bowl with visible chicken pieces in rich tomato gravy garnished with cream",
        rating: 4.9,
        reviews: 1567,
        prepTime: 30,
        spiceLevel: 1,
        ingredients: ["Chicken", "Tomatoes", "Cream", "Butter", "Fenugreek"],
        dietary: ["halal"],
        badge: "Bestseller",
        isNew: false,
        discount: 13
      },
      {
        id: 22,
        name: "Chicken Chettinad",
        description: "Spicy South Indian curry with roasted spices and coconut. Bold and aromatic flavors.",
        price: 269,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1632479442252-d569931d1891",
        imageAlt: "Dark brown Chettinad curry with chicken pieces in spicy gravy with visible black pepper and curry leaves",
        rating: 4.7,
        reviews: 892,
        prepTime: 35,
        spiceLevel: 3,
        ingredients: ["Chicken", "Coconut", "Pepper", "Fennel", "Curry Leaves"],
        dietary: ["halal", "high-protein"],
        badge: "Spicy",
        isNew: false,
        discount: null
      },
      {
        id: 23,
        name: "Mutton Rogan Josh",
        description: "Kashmiri specialty with tender mutton in aromatic red gravy. Rich and flavorful.",
        price: 349,
        originalPrice: 399,
        image: "https://images.unsplash.com/photo-1708782340372-27ca3c98f874",
        imageAlt: "Red colored rogan josh curry with mutton pieces in thick gravy garnished with coriander in copper vessel",
        rating: 4.8,
        reviews: 734,
        prepTime: 45,
        spiceLevel: 2,
        ingredients: ["Mutton", "Yogurt", "Kashmiri Chili", "Fennel", "Ginger"],
        dietary: ["halal"],
        badge: "Premium",
        isNew: false,
        discount: 13
      },
      {
        id: 24,
        name: "Chicken Korma",
        description: "Mild and creamy curry with nuts and aromatic spices. Perfect for those who prefer less spice.",
        price: 289,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1604442247807-69dd2578ff64",
        imageAlt: "Light yellow chicken korma with creamy gravy and visible cashew pieces garnished with saffron strands",
        rating: 4.6,
        reviews: 623,
        prepTime: 30,
        spiceLevel: 1,
        ingredients: ["Chicken", "Cashews", "Cream", "Yogurt", "Saffron"],
        dietary: ["halal"],
        badge: null,
        isNew: false,
        discount: null
      },
      {
        id: 25,
        name: "Chicken Vindaloo",
        description: "Goan specialty with tangy and spicy flavors. Fiery curry with vinegar and red chilies.",
        price: 279,
        originalPrice: 309,
        image: "https://images.unsplash.com/photo-1631006523912-b7f33d979cf6",
        imageAlt: "Dark red vindaloo curry with chicken pieces in spicy tangy gravy with visible red chilies and potatoes",
        rating: 4.7,
        reviews: 456,
        prepTime: 35,
        spiceLevel: 4,
        ingredients: ["Chicken", "Vinegar", "Red Chilies", "Garlic", "Potatoes"],
        dietary: ["halal", "high-protein"],
        badge: "Extra Spicy",
        isNew: false,
        discount: 10
      },
      {
        id: 26,
        name: "Mutton Nihari",
        description: "Slow-cooked overnight curry with tender mutton. Rich, aromatic, and deeply flavorful.",
        price: 369,
        originalPrice: null,
        image: "https://img.rocket.new/generatedImages/rocket_gen_img_160b87579-1763713364811.png",
        imageAlt: "Brown nihari curry with tender mutton pieces in thick gravy garnished with ginger julienne and coriander",
        rating: 4.9,
        reviews: 512,
        prepTime: 40,
        spiceLevel: 2,
        ingredients: ["Mutton", "Wheat Flour", "Fennel", "Ginger", "Spices"],
        dietary: ["halal"],
        badge: "Chef\'s Special",
        isNew: true,
        discount: null
      },
      {
        id: 27,
        name: "Chicken Kadai",
        description: "Wok-tossed chicken with bell peppers and tomatoes. Dry and flavorful curry.",
        price: 269,
        originalPrice: 299,
        image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f9b1cdd5-1763713362906.png",
        imageAlt: "Chicken kadai with visible bell pepper pieces and tomatoes in semi-dry gravy in traditional kadai vessel",
        rating: 4.6,
        reviews: 678,
        prepTime: 25,
        spiceLevel: 2,
        ingredients: ["Chicken", "Bell Peppers", "Tomatoes", "Coriander", "Spices"],
        dietary: ["halal", "high-protein"],
        badge: null,
        isNew: false,
        discount: 10
      },
      {
        id: 28,
        name: "Mutton Keema",
        description: "Minced mutton curry with peas and aromatic spices. Perfect with bread or rice.",
        price: 299,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1512010410337-0e8dee0280c6",
        imageAlt: "Brown mutton keema with green peas in thick gravy garnished with coriander and ginger in white bowl",
        rating: 4.7,
        reviews: 534,
        prepTime: 30,
        spiceLevel: 2,
        ingredients: ["Mutton Mince", "Peas", "Onions", "Tomatoes", "Spices"],
        dietary: ["halal", "high-protein"],
        badge: null,
        isNew: false,
        discount: null
      },
      {
        id: 29,
        name: "Chicken Saagwala",
        description: "Chicken cooked with spinach and aromatic spices. Healthy and delicious.",
        price: 279,
        originalPrice: 309,
        image: "https://images.unsplash.com/photo-1708782345297-ce50e319fec2",
        imageAlt: "Green saagwala curry with chicken pieces in spinach gravy garnished with cream swirl and ginger",
        rating: 4.6,
        reviews: 445,
        prepTime: 30,
        spiceLevel: 2,
        ingredients: ["Chicken", "Spinach", "Cream", "Garlic", "Spices"],
        dietary: ["halal", "high-protein"],
        badge: null,
        isNew: false,
        discount: 10
      },
      {
        id: 30,
        name: "Chicken Tikka Masala",
        description: "Grilled chicken tikka in creamy tomato gravy. Rich and flavorful.",
        price: 289,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1721815967994-cae8b077191d",
        imageAlt: "Orange tikka masala curry with grilled chicken pieces in creamy tomato gravy garnished with kasuri methi",
        rating: 4.8,
        reviews: 923,
        prepTime: 30,
        spiceLevel: 2,
        ingredients: ["Chicken Tikka", "Tomatoes", "Cream", "Fenugreek", "Spices"],
        dietary: ["halal"],
        badge: "Popular",
        isNew: false,
        discount: null
      },
      {
        id: 31,
        name: "Mutton Paya",
        description: "Traditional slow-cooked trotters curry. Rich in collagen and incredibly flavorful.",
        price: 329,
        originalPrice: 369,
        image: "https://img.rocket.new/generatedImages/rocket_gen_img_1140933b9-1763713361574.png",
        imageAlt: "Brown paya curry with mutton trotters in thick gelatinous gravy garnished with ginger and coriander",
        rating: 4.7,
        reviews: 389,
        prepTime: 50,
        spiceLevel: 2,
        ingredients: ["Mutton Trotters", "Onions", "Ginger", "Garlic", "Spices"],
        dietary: ["halal", "high-protein"],
        badge: "Traditional",
        isNew: true,
        discount: 11
      },
      {
        id: 32,
        name: "Chicken Handi",
        description: "Chicken cooked in earthen pot with aromatic spices. Smoky and flavorful.",
        price: 279,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1615957507041-1f8d31c821af",
        imageAlt: "Chicken handi curry in clay pot with visible chicken pieces in brown gravy garnished with cream and coriander",
        rating: 4.6,
        reviews: 567,
        prepTime: 30,
        spiceLevel: 2,
        ingredients: ["Chicken", "Yogurt", "Tomatoes", "Cream", "Spices"],
        dietary: ["halal"],
        badge: null,
        isNew: false,
        discount: null
      },
      {
        id: 33,
        name: "Mutton Bhuna",
        description: "Dry mutton curry with caramelized onions and spices. Rich and intense flavors.",
        price: 349,
        originalPrice: 389,
        image: "https://images.unsplash.com/photo-1587555043515-32e3e780a5c8",
        imageAlt: "Dark brown bhuna curry with mutton pieces in thick dry gravy with caramelized onions and whole spices",
        rating: 4.8,
        reviews: 478,
        prepTime: 40,
        spiceLevel: 3,
        ingredients: ["Mutton", "Onions", "Tomatoes", "Yogurt", "Spices"],
        dietary: ["halal", "high-protein"],
        badge: null,
        isNew: false,
        discount: 10
      },
      {
        id: 34,
        name: "Chicken Changezi",
        description: "Mughlai curry with rich tomato and cream gravy. Mild and aromatic.",
        price: 289,
        originalPrice: 329,
        image: "https://images.unsplash.com/photo-1721815967994-cae8b077191d",
        imageAlt: "Red-orange changezi curry with chicken pieces in creamy tomato gravy garnished with kasuri methi",
        rating: 4.7,
        reviews: 412,
        prepTime: 30,
        spiceLevel: 1,
        ingredients: ["Chicken", "Tomatoes", "Cream", "Cashews", "Spices"],
        dietary: ["halal"],
        badge: null,
        isNew: false,
        discount: 12
      },
      {
        id: 35,
        name: "Mutton Curry",
        description: "Classic home-style mutton curry with traditional spices. Comfort food at its best.",
        price: 329,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1712758549341-dd86316eb4af",
        imageAlt: "Brown mutton curry with tender meat pieces in traditional gravy garnished with coriander and green chilies",
        rating: 4.6,
        reviews: 634,
        prepTime: 40,
        spiceLevel: 2,
        ingredients: ["Mutton", "Onions", "Tomatoes", "Yogurt", "Spices"],
        dietary: ["halal", "high-protein"],
        badge: null,
        isNew: false,
        discount: null
      }]

    },
    breads: {
      name: "Breads & Rotis",
      description: "Freshly baked breads and rotis prepared in traditional tandoor. Perfect accompaniment to curries.",
      items: [
      {
        id: 36,
        name: "Butter Naan",
        description: "Soft leavened bread brushed with butter. Perfect with any curry.",
        price: 49,
        originalPrice: 59,
        image: "https://images.unsplash.com/photo-1690915475901-6c08af925906",
        imageAlt: "Golden butter naan bread with visible butter coating and char marks from tandoor on wooden board",
        rating: 4.8,
        reviews: 2134,
        prepTime: 10,
        spiceLevel: 0,
        ingredients: ["Flour", "Yogurt", "Butter", "Yeast", "Milk"],
        dietary: [],
        badge: "Bestseller",
        isNew: false,
        discount: 17
      },
      {
        id: 37,
        name: "Garlic Naan",
        description: "Naan topped with fresh garlic and coriander. Aromatic and delicious.",
        price: 59,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1613308807587-5a70f1331b5b",
        imageAlt: "Garlic naan with visible garlic pieces and coriander garnish with golden brown spots from tandoor",
        rating: 4.7,
        reviews: 1876,
        prepTime: 10,
        spiceLevel: 0,
        ingredients: ["Flour", "Garlic", "Coriander", "Butter", "Yeast"],
        dietary: [],
        badge: "Popular",
        isNew: false,
        discount: null
      },
      {
        id: 38,
        name: "Tandoori Roti",
        description: "Whole wheat bread cooked in tandoor. Healthy and nutritious.",
        price: 29,
        originalPrice: 35,
        image: "https://images.unsplash.com/photo-1716568881407-916262ecf96d",
        imageAlt: "Brown tandoori roti with char marks and whole wheat texture stacked on white plate",
        rating: 4.6,
        reviews: 1567,
        prepTime: 8,
        spiceLevel: 0,
        ingredients: ["Whole Wheat", "Water", "Salt"],
        dietary: [],
        badge: "Healthy",
        isNew: false,
        discount: 17
      },
      {
        id: 39,
        name: "Cheese Naan",
        description: "Naan stuffed with melted cheese. Rich and indulgent.",
        price: 79,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1637805121647-dc39c04373f2",
        imageAlt: "Cheese naan with melted cheese visible inside and golden brown exterior with butter coating",
        rating: 4.8,
        reviews: 1234,
        prepTime: 12,
        spiceLevel: 0,
        ingredients: ["Flour", "Cheese", "Butter", "Yeast", "Milk"],
        dietary: [],
        badge: null,
        isNew: true,
        discount: null
      },
      {
        id: 40,
        name: "Laccha Paratha",
        description: "Multi-layered flaky bread. Crispy and buttery.",
        price: 59,
        originalPrice: 69,
        image: "https://images.unsplash.com/photo-1618115070889-1f9ef2d1258a",
        imageAlt: "Laccha paratha with visible multiple layers and flaky texture brushed with ghee on wooden surface",
        rating: 4.7,
        reviews: 1089,
        prepTime: 10,
        spiceLevel: 0,
        ingredients: ["Flour", "Ghee", "Salt", "Water"],
        dietary: [],
        badge: null,
        isNew: false,
        discount: 14
      },
      {
        id: 41,
        name: "Kulcha",
        description: "Leavened bread with stuffing options. Soft and flavorful.",
        price: 69,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1598616015790-122f2f871b62",
        imageAlt: "Stuffed kulcha with golden brown top and visible filling garnished with butter and coriander",
        rating: 4.6,
        reviews: 892,
        prepTime: 12,
        spiceLevel: 0,
        ingredients: ["Flour", "Potato", "Onion", "Yeast", "Butter"],
        dietary: [],
        badge: null,
        isNew: false,
        discount: null
      }]

    },
    desserts: {
      name: "Desserts",
      description: "Traditional Indian sweets and desserts to end your meal on a sweet note.",
      items: [
      {
        id: 42,
        name: "Gulab Jamun",
        description: "Soft milk dumplings soaked in rose-flavored sugar syrup. Classic Indian dessert.",
        price: 89,
        originalPrice: 99,
        image: "https://images.unsplash.com/photo-1681476747916-8a8fc7e2001e",
        imageAlt: "Dark brown gulab jamun balls in sweet syrup garnished with pistachios and rose petals in white bowl",
        rating: 4.9,
        reviews: 1678,
        prepTime: 5,
        spiceLevel: 0,
        ingredients: ["Milk Powder", "Sugar", "Rose Water", "Cardamom", "Ghee"],
        dietary: [],
        badge: "Bestseller",
        isNew: false,
        discount: 10
      },
      {
        id: 43,
        name: "Rasmalai",
        description: "Soft cheese patties in sweetened milk. Creamy and delicious.",
        price: 99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1609567368873-dd6012470cf6",
        imageAlt: "White rasmalai pieces in creamy milk garnished with saffron strands and chopped pistachios",
        rating: 4.8,
        reviews: 1234,
        prepTime: 5,
        spiceLevel: 0,
        ingredients: ["Paneer", "Milk", "Sugar", "Saffron", "Cardamom"],
        dietary: [],
        badge: "Popular",
        isNew: false,
        discount: null
      },
      {
        id: 44,
        name: "Kheer",
        description: "Rice pudding with nuts and cardamom. Traditional comfort dessert.",
        price: 79,
        originalPrice: 89,
        image: "https://images.unsplash.com/photo-1558521700-4e77959a5275",
        imageAlt: "Creamy kheer in bowl with visible rice grains garnished with almonds and raisins",
        rating: 4.7,
        reviews: 1089,
        prepTime: 5,
        spiceLevel: 0,
        ingredients: ["Rice", "Milk", "Sugar", "Cardamom", "Nuts"],
        dietary: [],
        badge: null,
        isNew: false,
        discount: 11
      },
      {
        id: 45,
        name: "Kulfi",
        description: "Traditional Indian ice cream with cardamom and pistachios. Rich and creamy.",
        price: 69,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1713387491955-8219f68d623e",
        imageAlt: "Kulfi ice cream on stick with visible pistachio pieces and creamy texture on decorative plate",
        rating: 4.8,
        reviews: 1456,
        prepTime: 5,
        spiceLevel: 0,
        ingredients: ["Milk", "Sugar", "Cardamom", "Pistachios", "Saffron"],
        dietary: [],
        badge: null,
        isNew: true,
        discount: null
      },
      {
        id: 46,
        name: "Gajar Halwa",
        description: "Carrot pudding with nuts and ghee. Warm and comforting.",
        price: 89,
        originalPrice: 99,
        image: "https://images.unsplash.com/photo-1708782341087-11f8279dd210",
        imageAlt: "Orange gajar halwa in bowl with visible carrot shreds garnished with cashews and silver leaf",
        rating: 4.7,
        reviews: 892,
        prepTime: 5,
        spiceLevel: 0,
        ingredients: ["Carrots", "Milk", "Sugar", "Ghee", "Nuts"],
        dietary: [],
        badge: "Seasonal",
        isNew: false,
        discount: 10
      },
      {
        id: 47,
        name: "Ras Malai Cake",
        description: "Fusion dessert combining rasmalai with cake. Unique and delicious.",
        price: 129,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1688234215821-268bccff69e0",
        imageAlt: "White ras malai cake slice with cream layers garnished with pistachios and saffron strands",
        rating: 4.9,
        reviews: 678,
        prepTime: 5,
        spiceLevel: 0,
        ingredients: ["Cake", "Rasmalai", "Cream", "Pistachios", "Saffron"],
        dietary: [],
        badge: "Chef\'s Special",
        isNew: true,
        discount: null
      },
      {
        id: 48,
        name: "Phirni",
        description: "Ground rice pudding served in earthen pots. Creamy and aromatic.",
        price: 79,
        originalPrice: 89,
        image: "https://images.unsplash.com/photo-1598860019603-3d5fb4beac83",
        imageAlt: "Phirni in clay pot with smooth creamy texture garnished with rose petals and chopped almonds",
        rating: 4.6,
        reviews: 734,
        prepTime: 5,
        spiceLevel: 0,
        ingredients: ["Rice", "Milk", "Sugar", "Cardamom", "Rose Water"],
        dietary: [],
        badge: null,
        isNew: false,
        discount: 11
      },
      {
        id: 49,
        name: "Shahi Tukda",
        description: "Bread pudding with rabri and nuts. Royal Mughlai dessert.",
        price: 99,
        originalPrice: null,
        image: "https://img.rocket.new/generatedImages/rocket_gen_img_1c0b0903d-1763713362067.png",
        imageAlt: "Shahi tukda with fried bread soaked in rabri garnished with silver leaf and mixed nuts",
        rating: 4.8,
        reviews: 567,
        prepTime: 5,
        spiceLevel: 0,
        ingredients: ["Bread", "Milk", "Sugar", "Ghee", "Nuts"],
        dietary: [],
        badge: "Premium",
        isNew: false,
        discount: null
      },
      {
        id: 50,
        name: "Falooda",
        description: "Rose-flavored dessert drink with vermicelli and ice cream. Refreshing and sweet.",
        price: 89,
        originalPrice: 99,
        image: "https://images.unsplash.com/photo-1725646115929-5181fbf9ef0e",
        imageAlt: "Tall glass of pink falooda with visible vermicelli noodles topped with ice cream and nuts",
        rating: 4.7,
        reviews: 1123,
        prepTime: 5,
        spiceLevel: 0,
        ingredients: ["Milk", "Rose Syrup", "Vermicelli", "Ice Cream", "Basil Seeds"],
        dietary: [],
        badge: null,
        isNew: false,
        discount: 10
      },
      {
        id: 51,
        name: "Double Ka Meetha",
        description: "Hyderabadi bread pudding with saffron and nuts. Rich and decadent.",
        price: 89,
        originalPrice: null,
        image: "https://img.rocket.new/generatedImages/rocket_gen_img_101e45b5c-1763713361072.png",
        imageAlt: "Double ka meetha with fried bread pieces in sweet milk garnished with saffron and cashews",
        rating: 4.6,
        reviews: 445,
        prepTime: 5,
        spiceLevel: 0,
        ingredients: ["Bread", "Milk", "Sugar", "Saffron", "Nuts"],
        dietary: [],
        badge: null,
        isNew: true,
        discount: null
      }]

    }
  };

  const currentCategory = categoryData?.[categoryParam] || categoryData?.biryani;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [categoryParam]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters, sortBy, categoryParam]);

  const handleFilterChange = (filterType, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      priceRange: 'all',
      spiceLevel: [],
      prepTime: [],
      dietary: []
    });
  };

  const filterItems = (items) => {
    return items?.filter((item) => {
      if (filters?.priceRange !== 'all') {
        const [min, max] = filters?.priceRange?.split('-')?.map((v) => v === '+' ? Infinity : parseInt(v));
        if (item?.price < min || item?.price > max) return false;
      }

      if (filters?.spiceLevel?.length > 0) {
        const spiceLevelMap = { 'mild': 1, 'medium': 2, 'hot': 3, 'extra-hot': 4 };
        if (!filters?.spiceLevel?.some((level) => spiceLevelMap?.[level] === item?.spiceLevel)) {
          return false;
        }
      }

      if (filters?.prepTime?.length > 0) {
        const matchesTime = filters?.prepTime?.some((time) => {
          const timeNum = parseInt(time);
          if (timeNum === 15) return item?.prepTime < 15;
          if (timeNum === 30) return item?.prepTime >= 15 && item?.prepTime < 30;
          if (timeNum === 45) return item?.prepTime >= 30 && item?.prepTime < 45;
          if (timeNum === 60) return item?.prepTime >= 45;
          return false;
        });
        if (!matchesTime) return false;
      }

      if (filters?.dietary?.length > 0) {
        if (!filters?.dietary?.every((diet) => item?.dietary?.includes(diet))) {
          return false;
        }
      }

      return true;
    });
  };

  const sortItems = (items) => {
    const sorted = [...items];
    switch (sortBy) {
      case 'price-low':
        return sorted?.sort((a, b) => a?.price - b?.price);
      case 'price-high':
        return sorted?.sort((a, b) => b?.price - a?.price);
      case 'rating':
        return sorted?.sort((a, b) => b?.rating - a?.rating);
      case 'newest':
        return sorted?.sort((a, b) => (b?.isNew ? 1 : 0) - (a?.isNew ? 1 : 0));
      case 'popularity':
      default:
        return sorted?.sort((a, b) => b?.reviews - a?.reviews);
    }
  };

  const filteredItems = filterItems(currentCategory?.items);
  const sortedItems = sortItems(filteredItems);

  const totalPages = Math.ceil(sortedItems?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedItems = sortedItems?.slice(startIndex, startIndex + itemsPerPage);

  const handleAddToCart = async (item, quantity) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const currentCount = parseInt(localStorage.getItem('cartItemCount') || '0');
        localStorage.setItem('cartItemCount', (currentCount + quantity).toString());
        window.dispatchEvent(new Event('storage'));
        resolve();
      }, 500);
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="main-content">
        <CategoryHeader
          category={currentCategory?.name}
          itemCount={currentCategory?.items?.length}
          description={currentCategory?.description} />


        <SortControls
          sortBy={sortBy}
          onSortChange={setSortBy}
          onToggleFilters={() => setIsFilterOpen(true)}
          resultCount={filteredItems?.length} />


        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex gap-8">
            <aside className="hidden lg:block w-80 flex-shrink-0">
              <div className="sticky top-32">
                <FilterPanel
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onClearFilters={handleClearFilters}
                  isOpen={false}
                  onClose={() => {}} />

              </div>
            </aside>

            <div className="flex-1 min-w-0">
              <FoodGrid items={paginatedItems} onAddToCart={handleAddToCart} />
              
              {totalPages > 1 &&
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage} />

              }
            </div>
          </div>
        </div>

        <FilterPanel
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
          isOpen={isFilterOpen}
          onClose={() => setIsFilterOpen(false)} />

      </main>
    </div>);

};

export default FoodCategory;