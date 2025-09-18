import React, { useState, useEffect } from 'react';
import InventorySection from './InventorySection';
import ScoringMatrix from './ScoringMatrix';
import { Section } from '../types';

const SelfPerceptionInventory: React.FC = () => {
    const [sections, setSections] = useState<Section[]>([
        {
            id: 'A',
            title: 'SECTION A',
            subtitle: 'WHEN INVOLVED IN A PROJECT WITH OTHER PEOPLE:',
            totalPoints: 0,
            items: [
                { id: 1, text: 'I can be relied upon to see that work that needs to be done is organised.', isChecked: false, points: 0 },
                { id: 2, text: 'I pick up slips and omissions that others fail to notice.', isChecked: false, points: 0 },
                { id: 3, text: 'I react strongly when meetings look like losing track of the main objective.', isChecked: false, points: 0 },
                { id: 4, text: 'I produce original suggestions.', isChecked: false, points: 0 },
                { id: 5, text: 'I analyse other people\'s ideas objectively, for both merits and failings.', isChecked: false, points: 0 },
                { id: 6, text: 'I am keen to find out the latest ideas and developments.', isChecked: false, points: 0 },
                { id: 7, text: 'I have an aptitude for organising people.', isChecked: false, points: 0 },
                { id: 8, text: 'I am always ready to support good suggestions that help to resolve a problem.', isChecked: false, points: 0 }
            ]
        },
        {
            id: 'B',
            title: 'SECTION B',
            subtitle: 'IN SEEKING SATISFACTION THROUGH MY WORK:',
            totalPoints: 0,
            items: [
                { id: 1, text: 'I like to have a strong influence on decisions.', isChecked: false, points: 0 },
                { id: 2, text: 'I feel in my element where work requires a high degree of attention and concentration.', isChecked: false, points: 0 },
                { id: 3, text: 'I am concerned to help colleagues with their problems.', isChecked: false, points: 0 },
                { id: 4, text: 'I like to make critical discrimination between alternatives.', isChecked: false, points: 0 },
                { id: 5, text: 'I tend to have a creative approach to problem solving.', isChecked: false, points: 0 },
                { id: 6, text: 'I enjoy reconciling different points of view.', isChecked: false, points: 0 },
                { id: 7, text: 'I am more interested in practicalities than new ideas.', isChecked: false, points: 0 },
                { id: 8, text: 'I particularly enjoy exploring different views and techniques.', isChecked: false, points: 0 }
            ]
        },
        {
            id: 'C',
            title: 'SECTION C',
            subtitle: 'WHEN THE TEAM IS TRYING TO SOLVE A PARTICULARLY COMPLEX PROBLEM:',
            totalPoints: 0,
            items: [
                { id: 1, text: 'I keep a watching eye on areas where difficulty may arise.', isChecked: false, points: 0 },
                { id: 2, text: 'I explore ideas that may have a wider application than in the immediate task.', isChecked: false, points: 0 },
                { id: 3, text: 'I like to weigh up and evaluate a range of suggestions thoroughly before choosing.', isChecked: false, points: 0 },
                { id: 4, text: 'I can co-ordinate and use productively other people\'s abilities and talents.', isChecked: false, points: 0 },
                { id: 5, text: 'I maintain a steady systematic approach, whatever the pressures.', isChecked: false, points: 0 },
                { id: 6, text: 'I often produce a new approach to a long continuing problem.', isChecked: false, points: 0 },
                { id: 7, text: 'I am ready to make my personal views known in a forceful way if necessary.', isChecked: false, points: 0 },
                { id: 8, text: 'I am ready to help whenever I can.', isChecked: false, points: 0 }
            ]
        },
        {
            id: 'D',
            title: 'SECTION D',
            subtitle: 'IN CARRYING OUT MY DAY-TO-DAY WORK:',
            totalPoints: 0,
            items: [
                { id: 1, text: 'I am keen to see there is nothing vague about my task and objectives.', isChecked: false, points: 0 },
                { id: 2, text: 'I am not reluctant to emphasise my own point of view in meetings.', isChecked: false, points: 0 },
                { id: 3, text: 'I can work with all sorts of people provided that they have got something worthwhile to contribute.', isChecked: false, points: 0 },
                { id: 4, text: 'I make a point of following up interesting ideas and people.', isChecked: false, points: 0 },
                { id: 5, text: 'I can usually find the argument to refute unsound propositions.', isChecked: false, points: 0 },
                { id: 6, text: 'I tend to see patterns where others would see items as unconnected.', isChecked: false, points: 0 },
                { id: 7, text: 'Being busy gives me real satisfaction.', isChecked: false, points: 0 },
                { id: 8, text: 'I have a quiet interest in getting to know people better.', isChecked: false, points: 0 }
            ]
        },
        {
            id: 'E',
            title: 'SECTION E',
            subtitle: 'IF I AM SUDDENLY GIVEN A DIFFICULT TASK WITH LIMITED TIME AND UNFAMILIAR PEOPLE:',
            totalPoints: 0,
            items: [
                { id: 1, text: 'I often find my imagination frustrated by working in a group.', isChecked: false, points: 0 },
                { id: 2, text: 'I find my personal skill particularly appropriate in achieving agreement.', isChecked: false, points: 0 },
                { id: 3, text: 'My feelings seldom interfere with my judgement.', isChecked: false, points: 0 },
                { id: 4, text: 'I strive to build up an effective structure.', isChecked: false, points: 0 },
                { id: 5, text: 'I can work with people who vary widely in their personal qualities and outlook.', isChecked: false, points: 0 },
                { id: 6, text: 'I feel it is sometimes worth incurring some temporary unpopularity if one is to succeed in getting one\'s views across in a group.', isChecked: false, points: 0 },
                { id: 7, text: 'I usually know someone whose specialist knowledge is particularly apt.', isChecked: false, points: 0 },
                { id: 8, text: 'I seem to develop a natural sense of urgency.', isChecked: false, points: 0 }
            ]
        },
        {
            id: 'F',
            title: 'SECTION F',
            subtitle: 'WHEN SUDDENLY ASKED TO CONSIDER A NEW PROJECT:',
            totalPoints: 0,
            items: [
                { id: 1, text: 'I start to look around for possible ideas and openings.', isChecked: false, points: 0 },
                { id: 2, text: 'I am concerned to finish and perfect current work before I start.', isChecked: false, points: 0 },
                { id: 3, text: 'I approach the problem in a carefully analytical way.', isChecked: false, points: 0 },
                { id: 4, text: 'I am able to assert myself to get other people involved if necessary.', isChecked: false, points: 0 },
                { id: 5, text: 'I am able to take an independent and innovative look at most situations.', isChecked: false, points: 0 },
                { id: 6, text: 'I am happy to take the lead when action is required.', isChecked: false, points: 0 },
                { id: 7, text: 'I can respond positively to my colleagues and their initiatives.', isChecked: false, points: 0 },
                { id: 8, text: 'I find it hard to give in a job where the goals are not clearly defined.', isChecked: false, points: 0 }
            ]
        },
        {
            id: 'G',
            title: 'SECTION G',
            subtitle: 'IN CONTRIBUTING TO GROUP PROJECTS IN GENERAL:',
            totalPoints: 0,
            items: [
                { id: 1, text: 'I think I have a talent for sorting out the concrete steps that need to be taken given a broad brief.', isChecked: false, points: 0 },
                { id: 2, text: 'My considered judgement may take time but is usually near the mark.', isChecked: false, points: 0 },
                { id: 3, text: 'A broad range of personal contacts is important to my style of working.', isChecked: false, points: 0 },
                { id: 4, text: 'I have an eye for getting the details right.', isChecked: false, points: 0 },
                { id: 5, text: 'I try to make my mark in group meetings.', isChecked: false, points: 0 },
                { id: 6, text: 'I can see how ideas and techniques can be used in new relationships.', isChecked: false, points: 0 },
                { id: 7, text: 'I see both sides of a problem and take a decision acceptable to all.', isChecked: false, points: 0 },
                { id: 8, text: 'I get on well with others and work hard for the team.', isChecked: false, points: 0 }
            ]
        }
    ]);

    const [currentStep, setCurrentStep] = useState<'inventory' | 'scoring'>('inventory');

    const handleItemCheck = (sectionId: string, itemId: number) => {
        setSections(prev => prev.map(section =>
            section.id === sectionId
                ? {
                    ...section,
                    items: section.items.map(item =>
                        item.id === itemId
                            ? {
                                ...item,
                                isChecked: !item.isChecked,
                                points: !item.isChecked ? item.points : 0 // Clear points when unchecking
                            }
                            : item
                    )
                }
                : section
        ));
    };

    const handlePointsChange = (sectionId: string, itemId: number, points: number) => {
        setSections(prev => prev.map(section =>
            section.id === sectionId
                ? {
                    ...section,
                    items: section.items.map(item =>
                        item.id === itemId && item.isChecked // Only allow points change if item is checked
                            ? { ...item, points }
                            : item
                    )
                }
                : section
        ));
    };

    // Calculate total points for each section
    useEffect(() => {
        setSections(prev => prev.map(section => ({
            ...section,
            totalPoints: section.items.reduce((sum, item) => sum + item.points, 0)
        })));
    }, [sections]);

    const allSectionsComplete = sections.every(section => section.totalPoints === 10);

    return (
        <div className="container mx-auto p-4">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold mb-4">Self Perception Inventory</h1>
                <p className="text-lg mb-6">
                    To complete each section of this inventory, tick in the far left hand column the one, two or three
                    sentences most applicable to yourself.
                </p>
                <p className="text-md mb-4">
                    Then in the column on the right, apportion 10 points between those sentences that apply to you:
                    one of which you feel sums you up well while the other only applies some of the time. In this
                    instance you could give your first choice seven points and the remaining points to your second
                    choice. In some instances you might decide that there are two sentences which apply to you
                    equally - if this is the case, award five points to each.
                </p>
                <div className="alert alert-warning max-w-md mx-auto">
                    <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                    <span className="font-bold">You must allocate all 10 points in each section.</span>
                </div>
            </div>

            <div role="tablist" className="tabs tabs-border tabs-boxed justify-center gap-4 mb-8">
                <a
                    className={`tab ${currentStep === 'inventory' ? 'tab-active' : ''}`}
                    onClick={() => setCurrentStep('inventory')}
                >
                    Inventory Sections
                </a>
                <a
                    className={`tab ${currentStep === 'scoring' ? 'tab-active' : ''}`}
                    onClick={() => allSectionsComplete && setCurrentStep('scoring')}
                >
                    Scoring Matrix
                </a>
            </div>

            {currentStep === 'inventory' && (
                <div>
                    {sections.map(section => (
                        <InventorySection
                            key={section.id}
                            section={section}
                            onItemCheck={handleItemCheck}
                            onPointsChange={handlePointsChange}
                        />
                    ))}

                    <div className="text-center mt-8">
                        <button
                            className={`btn btn-lg ${allSectionsComplete ? 'btn-success' : 'btn-disabled'}`}
                            onClick={() => setCurrentStep('scoring')}
                            disabled={!allSectionsComplete}
                        >
                            {allSectionsComplete ? 'Proceed to Scoring' : `Complete All Sections (${sections.filter(s => s.totalPoints === 10).length}/7)`}
                        </button>
                    </div>
                </div>
            )}

            {currentStep === 'scoring' && (
                <ScoringMatrix sections={sections} />
            )}
        </div>
    );
};

export default SelfPerceptionInventory;