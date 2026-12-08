import React from "react";

import {parseStringArray} from "../../../utils/PageRenderEngine/typeGuards";
import { FiveCoreCompetencies } from
    "../../../screens/SyllabusView/Learning Outcomes/FiveCoreCompetencies";

import {
    FiveCoreCompetenciesComponent,
    FormState,
    FormValue,
} from "../../../utils/PageRenderEngine/types";

import {JsonRenderComponent} from "../../../utils/PageRenderEngine/jsonRenderer";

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

    const rawValue = formData[component.id];


    const value = parseStringArray(formData[component.id]) ?? [];

    return (
        <FiveCoreCompetencies
            five={component.competencies ?? []}
            value={value}
            onChange={(value) => onChange(component.id, value)}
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