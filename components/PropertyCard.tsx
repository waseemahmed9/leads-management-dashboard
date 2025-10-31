import React from 'react';
import { CalendarIcon, BedIcon, PriceIcon } from './icons';

interface PropertyCardProps {
    image: string;
    name: string;
    type: string;
    address: string;
    year: number;
    units: number;
    price: string;
    highlighted?: boolean;
}

const Stat: React.FC<{ icon: React.ReactNode; value: string | number }> = ({ icon, value }) => (
    <div className="flex items-center space-x-1 border border-gray-200 dark:border-gray-600 rounded-full px-2 py-0.5 text-xs">
        {icon}
        <span>{value}</span>
    </div>
);

const PropertyCard: React.FC<PropertyCardProps> = ({ image, name, type, address, year, units, price, highlighted }) => {
    const cardClasses = `
        bg-white dark:bg-dark-bg-card rounded-xl shadow-sm overflow-hidden
        border transition-all duration-300
        ${highlighted 
            ? 'border-primary dark:border-primary-light' 
            : 'border-light-border dark:border-dark-border'
        }
    `;

    const contentClasses = `
        p-3
        ${highlighted ? 'bg-primary-bg dark:bg-primary/20' : ''}
    `;

    return (
        <div className={cardClasses}>
            <div className={contentClasses}>
                <div className="flex items-start space-x-3">
                    <img src={image} alt={name} className="w-14 h-14 rounded-lg object-cover" />
                    <div className="flex-1">
                        <h3 className="font-bold text-sm text-light-text dark:text-dark-text">{name}</h3>
                        <p className="text-xs text-light-text-secondary dark:text-dark-text-secondary">{type}</p>
                        <p className="text-xs text-light-text dark:text-dark-text-secondary mt-1">{address}</p>
                    </div>
                </div>
                <div className="flex items-center space-x-2 mt-3 text-light-text-secondary dark:text-dark-text-secondary">
                    <Stat icon={<CalendarIcon className="w-4 h-4" />} value={year} />
                    <Stat icon={<BedIcon className="w-4 h-4" />} value={units} />
                    <Stat icon={<PriceIcon className="w-4 h-4" />} value={`$${price}`} />
                </div>
            </div>
        </div>
    );
};

export default PropertyCard;