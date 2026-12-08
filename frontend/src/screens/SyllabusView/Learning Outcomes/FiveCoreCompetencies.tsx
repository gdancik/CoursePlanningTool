
import AdditionalCompetenciesImage from "../../../assets/images/AdditionalCompetencies.png";
import KnowledgeTable from "../../../assets/images/Knowledge_table.png";
import SkillsTable from "../../../assets/images/Skill_table.png";
import AttitudeTable from "../../../assets/images/Attitudes_Table.png";
import {getImageSource} from "../../../components/SyllabusComponents/Image";
import { ReactNode } from "react";

export interface CoreCompetencyInterface {
    id: string;
    required: boolean;
    icon: string;
    alt: string;
    content: string;
};
export interface FiveCoreCompetenciesProps {
    five: CoreCompetencyInterface[];
    value: string[];
    onChange: (value: string[]) => void;
    children?: ReactNode;
}



export const FiveCoreCompetencies = ({
    five,
    value = [],
    onChange,
    children,
}: FiveCoreCompetenciesProps) => {

    const handleSelection = (id: string) => {
        onChange(
            value.includes(id)
                ? value.filter(selectedId => selectedId !== id)
                : [...value, id]
        );
    };

    return (
        <div className="background-area">
            <h2 className="core-title">
                Five Core Competencies
            </h2>

            {children && (
                <div className="mb-4">
                    {children}
                </div>
            )}

            <div className="core-competency-row">
                {five.map(competency => {
                    const isSelected = value.includes(competency.id);

                    return (
                        <button
                            key={competency.id}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => handleSelection(competency.id)}
                            className={`
                                core-competency-card
                                cursor-pointer rounded-lg border-2
                                transition-colors duration-150
                                ${isSelected
                                    ? "border-blue-500 bg-blue-50"
                                    : "border-transparent hover:border-blue-300"
                                }
                            `}
                        >
                            <img
                                src={getImageSource(competency.icon)}
                                alt={competency.alt}
                                className="core-icon"
                            />

                            <p>{competency.content}</p>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};