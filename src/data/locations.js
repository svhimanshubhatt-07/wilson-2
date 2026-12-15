export const ZONES = [
  'Noida',
  'Greater Noida',
  'Greater Noida West',
  'Jewar',
  'YEIDA',
];

export const LOCATIONS = [
  // Noida
  { id: 'LOC-01', zone: 'Noida', sectorOrVillage: 'Sector 62', type: 'Sector', pinCode: '201309' },
  { id: 'LOC-02', zone: 'Noida', sectorOrVillage: 'Sector 150', type: 'Sector', pinCode: '201310' },
  { id: 'LOC-03', zone: 'Noida', sectorOrVillage: 'Sector 75', type: 'Sector', pinCode: '201304' },
  { id: 'LOC-04', zone: 'Noida', sectorOrVillage: 'Sector 137', type: 'Sector', pinCode: '201305' },
  { id: 'LOC-05', zone: 'Noida', sectorOrVillage: 'Sector 44', type: 'Sector', pinCode: '201301' },
  { id: 'LOC-06', zone: 'Noida', sectorOrVillage: 'Sector 18', type: 'Sector', pinCode: '201301' },
  { id: 'LOC-07', zone: 'Noida', sectorOrVillage: 'Sector 78', type: 'Sector', pinCode: '201305' },
  { id: 'LOC-08', zone: 'Noida', sectorOrVillage: 'Sector 128', type: 'Sector', pinCode: '201304' },
  // Greater Noida
  { id: 'LOC-09', zone: 'Greater Noida', sectorOrVillage: 'Alpha 1', type: 'Sector', pinCode: '201310' },
  { id: 'LOC-10', zone: 'Greater Noida', sectorOrVillage: 'Beta 2', type: 'Sector', pinCode: '201308' },
  { id: 'LOC-11', zone: 'Greater Noida', sectorOrVillage: 'Gamma 1', type: 'Sector', pinCode: '201310' },
  { id: 'LOC-12', zone: 'Greater Noida', sectorOrVillage: 'Knowledge Park III', type: 'Sector', pinCode: '201306' },
  { id: 'LOC-13', zone: 'Greater Noida', sectorOrVillage: 'Surajpur', type: 'Village / Locality', pinCode: '201306' },
  { id: 'LOC-14', zone: 'Greater Noida', sectorOrVillage: 'Pari Chowk', type: 'Locality', pinCode: '201310' },
  { id: 'LOC-15', zone: 'Greater Noida', sectorOrVillage: 'Dadri', type: 'Town / Locality', pinCode: '203207' },
  { id: 'LOC-16', zone: 'Greater Noida', sectorOrVillage: 'Omega 1', type: 'Sector', pinCode: '201310' },
  // Greater Noida West
  { id: 'LOC-17', zone: 'Greater Noida West', sectorOrVillage: 'Noida Extension Sector 1', type: 'Sector', pinCode: '201306' },
  { id: 'LOC-18', zone: 'Greater Noida West', sectorOrVillage: 'Techzone 4', type: 'Sector', pinCode: '201306' },
  { id: 'LOC-19', zone: 'Greater Noida West', sectorOrVillage: 'Sector 16B', type: 'Sector', pinCode: '201306' },
  { id: 'LOC-20', zone: 'Greater Noida West', sectorOrVillage: 'Bisrakh', type: 'Village / Locality', pinCode: '201306' },
  { id: 'LOC-21', zone: 'Greater Noida West', sectorOrVillage: 'Sector 4', type: 'Sector', pinCode: '201309' },
  // Jewar
  { id: 'LOC-22', zone: 'Jewar', sectorOrVillage: 'Jewar Town', type: 'Town / Locality', pinCode: '203135' },
  { id: 'LOC-23', zone: 'Jewar', sectorOrVillage: 'Dayanatpur', type: 'Village', pinCode: '203135' },
  { id: 'LOC-24', zone: 'Jewar', sectorOrVillage: 'Ranhera', type: 'Village', pinCode: '203135' },
  { id: 'LOC-25', zone: 'Jewar', sectorOrVillage: 'Tappal Road', type: 'Locality', pinCode: '203135' },
  // YEIDA
  { id: 'LOC-26', zone: 'YEIDA', sectorOrVillage: 'YEIDA Sector 18', type: 'Sector', pinCode: '203201' },
  { id: 'LOC-27', zone: 'YEIDA', sectorOrVillage: 'YEIDA Sector 20', type: 'Sector', pinCode: '203201' },
  { id: 'LOC-28', zone: 'YEIDA', sectorOrVillage: 'YEIDA Sector 22D', type: 'Sector', pinCode: '203201' },
  { id: 'LOC-29', zone: 'YEIDA', sectorOrVillage: 'Dankaur', type: 'Town / Village', pinCode: '203201' },
  { id: 'LOC-30', zone: 'YEIDA', sectorOrVillage: 'Yamuna Expressway Sector 25', type: 'Sector', pinCode: '203201' },
];

export const PROJECTS_BY_ZONE = {
  Noida: ['ATS Knightsbridge', 'Tata Eureka Park', 'Supertech Capetown', 'Godrej Nest', 'Mahagun Moderne', 'Eldeco Utopia'],
  'Greater Noida': ['Jaypee Greens', 'ATS Dolce', 'Paramount Golf Foreste', 'Migsun Ultimo', 'Omaxe Connaught Place'],
  'Greater Noida West': ['Gaur City 2', 'Ace Divino', 'Cherry County', 'Nirala Estate', 'Arihant Arden', 'La Residentia'],
  Jewar: ['Airport Enclave', 'Jewar Greens', 'Yamuna Aviation City', 'Tappal Highway Plots'],
  YEIDA: ['YEIDA Sector 18 Plots', 'YEIDA Sector 20 Pocket B', 'Gaur Yamuna City', 'Supertech Upcountry', 'Nimbus The Express Park View'],
};

export function getLocationsByZone(zone) {
  if (!zone || zone === 'All') return LOCATIONS;
  return LOCATIONS.filter((loc) => loc.zone === zone);
}
