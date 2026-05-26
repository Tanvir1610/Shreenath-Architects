/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Bespoke Interiors';
  subCategory: string;
  image: string;
  description: string;
  location: string;
  year: string;
  features: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  details: string[];
}

export interface ConsultationRequest {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  projectType: string;
  description: string;
  preferredDate: string;
  createdAt: string;
}
