import React, { ReactNode } from "react";
import { getImageSource } from "../../../components/SyllabusComponents/Image";

export interface CoreCompetencyInterface {
    id: string;
    required?: boolean;
    icon: string;
    alt: string;
    content: string;
}

export interface FiveCoreCompetenciesProps {
    five: CoreCompetencyInterface[];
    value: string[];
    onChange: (id: string, checked: boolean) => void;
    children?: ReactNode;
}

export const FiveCoreCompetencies = ({
    five,
    value = [],
    onChange,
    children,
}: FiveCoreCompetenciesProps) => {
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
                    const checked = value.includes(competency.id);

                    return (
                        <label
                            key={competency.id}
                            className={`
                                core-competency-card
                                relative cursor-pointer rounded-lg
                                border-2 transition-colors duration-150
                                focus-within:ring-2 focus-within:ring-blue-400
                                ${checked
                                    ? "!border-blue-500 !bg-blue-50"
                                    : "!border-transparent hover:!border-blue-300"
                                }
                            `}
                        >
                            <input
                                type="checkbox"
                                checked={checked}
                                onChange={e =>
                                    onChange(
                                        competency.id,
                                        e.target.checked
                                    )
                                }
                                className="sr-only"
                                aria-label={competency.alt}
                            />

                            <img
                                src={getImageSource(competency.icon)}
                                alt={competency.alt}
                                className="core-icon"
                            />

                            <p>{competency.content}</p>

                            {checked && (
                                <span className="text-blue-600 font-semibold">
                                    Selected
                                </span>
                            )}
                        </label>
                    );
                })}
            </div>
        </div>
    );
};