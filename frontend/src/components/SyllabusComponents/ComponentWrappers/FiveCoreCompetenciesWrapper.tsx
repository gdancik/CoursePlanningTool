
import React from "react";
import { parseStringArray } from "../../../utils/PageRenderEngine/typeGuards";
import { FiveCoreCompetencies } from "../../../screens/SyllabusView/Learning Outcomes/FiveCoreCompetencies";
import {
    FiveCoreCompetenciesComponent,
    FormState,
    FormValue
} from "../../../utils/PageRenderEngine/types";
import { JsonRenderComponent } from "../../../utils/PageRenderEngine/jsonRenderer";

interface FiveCoreCompetenciesWrapperProps {
    component: FiveCoreCompetenciesComponent;
    formData: FormState;
    onChange: (fieldId: string, value: FormValue) => void;
}

export default function FiveCoreCompetenciesWrapper({
    component,
    formData,
    onChange
}: FiveCoreCompetenciesWrapperProps) {
    const fieldId = component.id;
    const rawValue = formData[fieldId];

    const value = parseStringArray(rawValue) ??
        (Array.isArray(rawValue)
            ? rawValue.flatMap(item => {
                if (
                    item &&
                    typeof item === "object" &&
                    "id" in item &&
                    typeof item.id === "string"
                ) {
                    return [item.id];
                }

                return [];
            })
            : []);

    const handleChange = (id: string, checked: boolean) => {
        const nextValue = checked
            ? Array.from(new Set([...value, id]))
            : value.filter(selectedId => selectedId !== id);

        onChange(fieldId, nextValue);
    };

    const selectedCompetencies = component.competencies
        .filter(competency => value.includes(competency.id))
        .map(({ id, alt, content }) => ({
            id,
            title: alt,
            description: content
        }));

    return (
        <>
            <input
                type="hidden"
                id={fieldId}
                value={JSON.stringify(selectedCompetencies)}
            />

            <FiveCoreCompetencies
                five={component.competencies ?? []}
                value={value}
                onChange={handleChange}
            >
                {component.content?.map((child, index) => (
                    <JsonRenderComponent
                        key={index}
                        component={child}
                        formData={formData}
                        onChange={onChange}
                    />
                ))}
            </FiveCoreCompetencies>
        </>
    );
}
