import React, { useState } from 'react';
import { SearchIcon, CloseIcon } from '../components/icons';
import PropertyCard from '../components/PropertyCard';
import AddPropertyModal from '../components/AddPropertyModal';

const initialPropertiesData = [
    {
        name: 'Keller Williams Elite Town Center',
        address: '2464 Royal Ln. Mesa, New Jersey 45463',
        type: '2-floor unit',
        year: 2017,
        units: 2,
        price: '6,000,000',
        image: 'https://picsum.photos/seed/prop1/400/400',
        highlighted: true,
    },
    {
        name: 'FIT Realty',
        address: '4517 Washington Ave. Manchester, Kentucky...',
        type: '2-floor unit',
        year: 2020,
        units: 5,
        price: '400,000',
        image: 'https://picsum.photos/seed/prop2/400/400'
    },
    {
        name: 'All Pros Real Estate',
        address: '8502 Preston Rd. Inglewood, Maine 98380',
        type: '2-floor unit',
        year: 2019,
        units: 3,
        price: '1,236,000',
        image: 'https://picsum.photos/seed/prop3/400/400'
    },
    {
        name: 'Beach Pros Realty Inc.',
        address: '2715 Ash Dr. San Jose, South Dakota 83475',
        type: '2-floor unit',
        year: 2019,
        units: 4,
        price: '886,300',
        image: 'https://picsum.photos/seed/prop4/400/400'
    },
    {
        name: 'Beach Pros Realty Inc.',
        address: '2715 Ash Dr. San Jose, South Dakota 83475',
        type: '2-floor unit',
        year: 2019,
        units: 4,
        price: '886,300',
        image: 'https://picsum.photos/seed/prop5/400/400'
    },
    {
        name: 'All Pros Real Estate',
        address: '8502 Preston Rd. Inglewood, Maine 98380',
        type: '2-floor unit',
        year: 2019,
        units: 3,
        price: '1,236,000',
        image: 'https://picsum.photos/seed/prop6/400/400'
    },
        {
        name: 'Exit Realty',
        address: '3517 W. Gray St. Utica, Pennsylvania 57867',
        type: '2-floor unit',
        year: 2016,
        units: 1,
        price: '886,320',
        image: 'https://picsum.photos/seed/prop7/400/400'
    },
    {
        name: 'Exit Realty',
        address: '3517 W. Gray St. Utica, Pennsylvania 57867',
        type: '2-floor unit',
        year: 2016,
        units: 1,
        price: '886,320',
        image: 'https://picsum.photos/seed/prop8/400/400'
    },
    {
        name: 'FIT Realty',
        address: '4517 Washington Ave. Manchester, Kentucky...',
        type: '2-floor unit',
        year: 2020,
        units: 5,
        price: '400,000',
        image: 'https://picsum.photos/seed/prop9/400/400'
    },
];

const duplicatedPropertiesData = initialPropertiesData.map(p => ({...p, highlighted: false}));
const propertiesData = [...initialPropertiesData, ...duplicatedPropertiesData];


const Properties: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <h1 className="text-3xl font-bold text-light-text dark:text-dark-text">Properties</h1>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <div className="relative w-full sm:w-auto">
                        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search properties..."
                            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-dark-bg-card border border-light-border dark:border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                        />
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                         <div className="bg-white dark:bg-dark-bg-card border border-light-border dark:border-dark-border rounded-lg px-3 py-2 text-sm flex items-center gap-2">
                            <span>Property type: <strong>Villa</strong></span>
                            <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                                <CloseIcon className="w-4 h-4" />
                            </button>
                        </div>
                        <button 
                            onClick={() => setIsModalOpen(true)}
                            className="bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                        >
                            Add Property
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {propertiesData.map((property, index) => (
                    <PropertyCard key={index} {...property} />
                ))}
            </div>
            
            <AddPropertyModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
};

export default Properties;