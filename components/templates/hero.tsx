import React from "react";
import  NavbarTop from "../molecule/navbar";
import { TypewriterEffectSmoothLanding } from "../molecule/hero";
import { ExpandableCardGrid } from "../molecule/card";

export function HeroSection() {
    return (
        <>
            <NavbarTop>
                <TypewriterEffectSmoothLanding />
                <ExpandableCardGrid />
                <ExpandableCardGrid />
            </NavbarTop>
        </>
    );
}
