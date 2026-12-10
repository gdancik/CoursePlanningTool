import React from "react";

import { parseStringArray } from
    "../../../utils/PageRenderEngine/typeGuards";

import { FiveCoreCompetencies } from
    "../../../screens/SyllabusView/Learning Outcomes/FiveCoreCompetencies";

import {
    FiveCoreCompetenciesComponent,
    FormState,
    FormValue,
} from "../../../utils/PageRenderEngine/types";

import { JsonRenderComponent } from
    "../../../utils/PageRenderEngine/jsonRenderer";

interface FiveCoreCompetenciesWrapperProps {
    component: FiveCoreCompetenciesComponent;
    formData: FormState;
    onChange: (fieldId: string, value: FormValue) => void;
}

export default function FiveCoreCompetenciesWrapper({
    component,
    formData,
    onChange,
}: FiveCoreCompetenciesWrapperProps) {

    const fieldId = component.id;
    const rawValue = formData[fieldId];
    const value = parseStringArray(rawValue) ?? [];

    const handleChange = (id: string, checked: boolean) => {
        const nextValue = checked
            ? Array.from(new Set([...value, id]))
            : value.filter(selectedId => selectedId !== id);

        onChange(fieldId, nextValue);
    };

    return (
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
    );
}