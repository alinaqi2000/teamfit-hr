import React from 'react';
import { Section } from '../types';

interface InventorySectionProps {
    section: Section;
    onItemCheck: (sectionId: string, itemId: number) => void;
    onPointsChange: (sectionId: string, itemId: number, points: number) => void;
}

const InventorySection: React.FC<InventorySectionProps> = ({
    section,
    onItemCheck,
    onPointsChange,
}) => {
    const remainingPoints = 10 - section.totalPoints;
    const isComplete = section.totalPoints === 10;
    const checkedItemsCount = section.items.filter(item => item.isChecked).length;
    const maxItemsReached = checkedItemsCount >= 3;

    return (
        <div className="card bg-base-100 shadow-xl mb-6 border border-primary">
            <div className="card-body">
                <h2 className="card-title text-xl font-bold">SECTION {section.id}</h2>
                <p className="text-sm mb-4">{section.subtitle}</p>

                <div className="alert alert-info mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <div>
                        <div className="font-bold">Points Remaining: {remainingPoints}/10</div>
                        <div className="font-bold">Items Selected: {checkedItemsCount}/3</div>
                        <div className="text-sm">Select up to 3 items and allocate all 10 points among them.</div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="table table-zebra w-full">
                        <thead>
                            <tr>
                                <th className="w-16">Tick</th>
                                <th>Statement</th>
                                <th className="w-20">Points</th>
                            </tr>
                        </thead>
                        <tbody>
                            {section.items.map((item) => (
                                <tr key={item.id} className={item.isChecked ? 'bg-primary/10' : ''}>
                                    <td>
                                        <input
                                            type="checkbox"
                                            className="checkbox checkbox-primary"
                                            checked={item.isChecked}
                                            onChange={() => onItemCheck(section.id, item.id)}
                                            disabled={!item.isChecked && maxItemsReached}
                                        />
                                    </td>
                                    <td className={`text-sm ${item.isChecked ? 'font-medium' : 'text-gray-500'}`}>
                                        {item.text}
                                    </td>
                                    <td>
                                        <input
                                            type="number"
                                            min="0"
                                            max="10"
                                            className="input input-bordered input-sm w-16 text-center"
                                            value={item.isChecked ? (item.points || '') : ''}
                                            onChange={(e) => onPointsChange(section.id, item.id, parseInt(e.target.value) || 0)}
                                            disabled={!item.isChecked || (remainingPoints === 0 && item.points === 0)}
                                            placeholder={item.isChecked ? '0' : '-'}
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="flex justify-between items-center mt-4">
                    <div className={`badge ${maxItemsReached ? 'badge-warning' : 'badge-info'} badge-lg`}>
                        Items: {checkedItemsCount}/3
                    </div>
                    <div className={`badge ${isComplete ? 'badge-success' : 'badge-warning'} badge-lg`}>
                        Total: {section.totalPoints}/10
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InventorySection;
