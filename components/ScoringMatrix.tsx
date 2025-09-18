import React from 'react';
import { Section } from '../types';

interface ScoringMatrixProps {
    sections: Section[];
}

const ScoringMatrix: React.FC<ScoringMatrixProps> = ({ sections }) => {
    const categories = ['SH', 'CO', 'PL', 'RI', 'ME', 'IMP', 'TW', 'CF'];

    // Question number mappings for each section and category (which questions map to which categories)
    const questionMappings: Record<string, Record<string, number>> = {
        'A': { SH: 3, CO: 7, PL: 4, RI: 6, ME: 5, IMP: 1, TW: 8, CF: 2 },
        'B': { SH: 1, CO: 6, PL: 5, RI: 8, ME: 4, IMP: 7, TW: 3, CF: 2 },
        'C': { SH: 7, CO: 4, PL: 6, RI: 2, ME: 3, IMP: 5, TW: 8, CF: 1 },
        'D': { SH: 2, CO: 3, PL: 6, RI: 4, ME: 5, IMP: 1, TW: 8, CF: 7 },
        'E': { SH: 6, CO: 5, PL: 1, RI: 7, ME: 3, IMP: 4, TW: 2, CF: 8 },
        'F': { SH: 6, CO: 4, PL: 5, RI: 1, ME: 3, IMP: 8, TW: 7, CF: 2 },
        'G': { SH: 5, CO: 7, PL: 6, RI: 3, ME: 2, IMP: 1, TW: 8, CF: 4 }
    };

    // Calculate the points for each category based on the section responses
    const calculateCategoryScore = (sectionId: string, category: string): number => {
        const section = sections.find(s => s.id === sectionId);
        if (!section) return 0;

        const questionNumber = questionMappings[sectionId][category];
        const item = section.items.find(item => item.id === questionNumber);
        return item?.points || 0;
    };

    // Calculate total for each category across all sections
    const calculateColumnTotal = (category: string): number => {
        return sections.reduce((sum, section) => {
            return sum + calculateCategoryScore(section.id, category);
        }, 0);
    };

    const getTopTwoScores = (): { primary: string; secondary: string; primaryScore: number; secondaryScore: number } => {
        const totals = categories.map(cat => ({
            category: cat,
            total: calculateColumnTotal(cat)
        })).sort((a, b) => b.total - a.total);

        return {
            primary: totals[0]?.category || '',
            secondary: totals[1]?.category || '',
            primaryScore: totals[0]?.total || 0,
            secondaryScore: totals[1]?.total || 0
        };
    };

    const { primary, secondary, primaryScore, secondaryScore } = getTopTwoScores();

    return (
        <div className="card bg-base-100 shadow-xl border border-primary">
            <div className="card-body">
                <h2 className="card-title text-xl font-bold mb-4">Scoring Key for Self Perception Inventory</h2>

                <p className="text-sm mb-4">
                    Your points allocation from the seven sections has been automatically transferred to the appropriate boxes below.
                    The pre-printed numbers in the grid refer to the question numbers for each section.
                    For example, if for Section A you scored seven points for question 6 and three points for question 1,
                    they are allocated in the columns RI and IMP respectively.
                </p>

                <div className="overflow-x-auto">
                    <table className="table table-bordered">
                        <thead>
                            <tr>
                                <th className="text-center">Section</th>
                                {categories.map(cat => (
                                    <th key={cat} className="text-center w-20">{cat}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {sections.map((section) => (
                                <tr key={section.id}>
                                    <td className="text-center font-bold">{section.id}</td>
                                    {categories.map(category => {
                                        const questionNum = questionMappings[section.id][category];
                                        const score = calculateCategoryScore(section.id, category);
                                        return (
                                            <td key={category} className="text-center p-2">
                                                <div className="relative">
                                                    <div className="text-xs text-gray-500 mb-1">
                                                        {questionNum}
                                                    </div>
                                                    <div className={`font-semibold ${score > 0 ? 'text-primary' : 'text-gray-400'}`}>
                                                        {score}
                                                    </div>
                                                </div>
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))}
                            <tr className="bg-base-200 font-bold">
                                <td className="text-center">TOTAL</td>
                                {categories.map(category => {
                                    const total = calculateColumnTotal(category);
                                    const isPrimary = category === primary;
                                    const isSecondary = category === secondary;
                                    return (
                                        <td key={category} className="text-center">
                                            <div className={`badge text-lg p-3 ${isPrimary ? 'badge-success' : isSecondary ? 'badge-warning' : 'badge-ghost'}`}>
                                                {total}
                                            </div>
                                        </td>
                                    );
                                })}
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="mt-6 p-4 bg-base-200 rounded-lg">
                    <h3 className="font-bold mb-2">Team Role Categories:</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm mb-4">
                        <div><strong>SH:</strong> Shaper</div>
                        <div><strong>CO:</strong> Coordinator</div>
                        <div><strong>PL:</strong> Plant</div>
                        <div><strong>RI:</strong> Resource Investigator</div>
                        <div><strong>ME:</strong> Monitor Evaluator</div>
                        <div><strong>IMP:</strong> Implementer</div>
                        <div><strong>TW:</strong> Team Worker</div>
                        <div><strong>CF:</strong> Completer Finisher</div>
                    </div>

                    <h3 className="font-bold mb-2">Your Results:</h3>
                    <p className="text-sm mb-4">
                        The highest two totals represent your primary and secondary preferred team roles.
                    </p>

                    {primaryScore > 0 && (
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2">
                                <div className="badge badge-success badge-lg">Primary Role: {primary}</div>
                                <span className="text-lg font-bold">({primaryScore} points)</span>
                            </div>
                            {secondaryScore > 0 && (
                                <div className="flex items-center gap-2">
                                    <div className="badge badge-warning badge-lg">Secondary Role: {secondary}</div>
                                    <span className="text-lg font-bold">({secondaryScore} points)</span>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ScoringMatrix;