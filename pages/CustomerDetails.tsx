import React from 'react';
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from '../components/icons';

// Data for Client Details
const clientDetails = {
  name: 'Aucity Infotech FZCO',
  email: 'info@aucity.ae',
  phone: '+91 99999 99998',
  address: 'Dubai Silicon Oasis, Dubai, United Arab Emirates, 123 456',
};

// Data for Client Campaigns
const campaignsData = [
  { name: 'ABC Campaign', date: '12 Jan - 30 Jan 2021', status: 'In Progress' },
  { name: 'ABC Campaign 2', date: '10 Feb - 20 Feb 2021', status: 'In Progress' },
  { name: 'Test Campaign', date: '10 Mar - 20 Mar 2021', status: 'In Progress' },
];

// Data for Client Contacts
const contactsData = [
    { name: 'Aucity Infotech FZCO', email: 'info@aucity.ae', phone: '+91 99999 99991' },
    { name: 'ABC Infotech', email: 'info1@abc.ae', phone: '+91 99999 99992' },
    { name: 'NEW Infotech', email: 'info@new.ae', phone: '+91 99999 99993' },
    { name: 'ABC Infotech 2', email: 'info2@aucity.ae', phone: '+91 99999 99994' },
    { name: 'ABC Infotech 3', email: 'info3@aucity.ae', phone: '+91 99999 99995' },
    { name: 'ABC Infotech 4', email: 'info4@aucity.ae', phone: '+91 99999 99996' },
];

interface CustomerDetailsProps {
  setCurrentPage: (page: string) => void;
}

const CustomerDetails: React.FC<CustomerDetailsProps> = ({ setCurrentPage }) => {
  return (
    <div className="space-y-6">
      <button
        onClick={() => setCurrentPage('Customers')}
        className="flex items-center space-x-2 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
        aria-label="Go back to customers list"
      >
        <ChevronLeftIcon className="w-5 h-5" />
        <span>Back</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-1 space-y-8">
          {/* Client Details Card */}
          <div className="bg-white dark:bg-dark-bg-card rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Client Details</h2>
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">{clientDetails.name}</h3>
              <p className="text-sm">
                <a href={`mailto:${clientDetails.email}`} className="text-blue-600 dark:text-blue-400 hover:underline">{clientDetails.email}</a>
                <span className="text-gray-400 dark:text-gray-500 mx-2">|</span>
                <span className="text-gray-700 dark:text-gray-300">{clientDetails.phone}</span>
              </p>
              <div>
                <label className="text-xs text-gray-500 dark:text-gray-400">Address</label>
                <div className="mt-1 p-3 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-dark-bg">
                  {clientDetails.address}
                </div>
              </div>
            </div>
          </div>

          {/* Client Campaigns Card */}
          <div className="bg-white dark:bg-dark-bg-card rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Client Campaigns</h2>
            <div className="space-y-4">
              {campaignsData.map((campaign, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-gray-200">{campaign.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{campaign.date}</p>
                  </div>
                  <span className="text-xs font-medium text-white bg-blue-500 px-3 py-1 rounded-full">
                    {campaign.status}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between mt-6 text-sm text-gray-500 dark:text-gray-400">
              <span>1-3 of 12</span>
              <div className="flex items-center space-x-1">
                <button className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 text-gray-400" disabled>
                  <ChevronLeftIcon className="w-5 h-5" />
                </button>
                <button className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
                  <ChevronRightIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2">
          {/* Client Contacts Card */}
          <div className="bg-white dark:bg-dark-bg-card rounded-xl shadow-sm">
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Client Contacts</h2>
              <button className="bg-green-500 text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-green-600 transition-colors text-sm shadow-sm">
                Add New
              </button>
            </div>
            
            {/* Contacts Table */}
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
               <div className="hidden md:grid grid-cols-3 gap-4 px-6 py-3 text-sm font-medium text-gray-600 dark:text-gray-300">
                  <div>Name</div>
                  <div>Email</div>
                  <div>Phone</div>
               </div>
               {contactsData.map(contact => (
                  <div key={contact.name} className="grid grid-cols-1 md:grid-cols-3 gap-x-4 gap-y-2 px-6 py-4 items-center text-sm">
                      <div className="font-semibold text-gray-800 dark:text-white">
                          <span className="md:hidden text-gray-500 dark:text-gray-400 font-medium mr-2">Name:</span>
                          {contact.name}
                      </div>
                       <div className="text-blue-600 dark:text-blue-400 hover:underline truncate">
                          <span className="md:hidden text-gray-500 dark:text-gray-400 mr-2">Email:</span>
                          <a href={`mailto:${contact.email}`}>{contact.email}</a>
                       </div>
                       <div className="text-gray-700 dark:text-gray-300">
                           <span className="md:hidden text-gray-500 dark:text-gray-400 mr-2">Phone:</span>
                           {contact.phone}
                      </div>
                  </div>
               ))}
            </div>

            {/* Pagination */}
            <div className="flex flex-wrap items-center justify-end gap-x-6 gap-y-2 px-6 py-4 text-sm text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-2">
                <span>Rows per page:</span>
                <div className="flex items-center space-x-1 cursor-pointer">
                  <span>6</span>
                  <ChevronDownIcon className="w-4 h-4" />
                </div>
              </div>
              <div>
                1-8 of 150
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 text-gray-400" disabled>
                  <ChevronLeftIcon className="w-5 h-5" />
                </button>
                <button className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
                  <ChevronRightIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDetails;