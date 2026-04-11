import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { AboutUs } from './about-us/about-us';
import { Dash } from './dash/dash';
import { Adduser } from './dash/adduser/adduser';
import { Displayuser } from './dash/displayuser/displayuser';

export const routes: Routes = [
    {
        path: "",
        component: Home
    },
    {
        path: "contact",
        component: Contact

    },
    {
        path: "about",
        component: AboutUs
    },
    {
        path: "dash",
        component: Dash,
        children:[
            {
                path: "adduser",
                component: Adduser
            },
            {
                path: "displayuser",
                component: Displayuser
            },
            {
                path: "",
                redirectTo: "adduser",
                pathMatch: "full"
            }

        ]
    }

];
