export interface Publication {
  title: string;
  author: string;
  journal: string;
  month: number;
  year: number;
  otherAuthors?: string;
  doi?: string;
  ads?: string;
  arxiv?: string;
  data?: string;
  software?: string;
  highlight?: boolean;
}

export const publications: Publication[] = [
  {
    title:
      "Beyond the Fast Rotators: A JWST Multi-Cycle Treasury Survey of Substellar Weather",
    author: "Natalia Oliveros-Gomez",
    otherAuthors:
      "Elena Manjavacas, Niall Whiteford, Caprice Phillips, Jared Bull, Kielan Hoch, Allison M. McCarthy, Beatriz Campos Estrada, Cian O'Toole, Evert Nasedkin, Stanimir Metchev, Gabriel-Dominique Marleau, Harshil Kothari, Antonia von Stauffenberg, Michael K. Plummer, Brianna I. Lacy, Fuda Nguyen, Xueqing Chen, Fei Wang, Genaro Súarez, Ben J. Sutlieff",
    journal: "White paper, JWST Multi-Cycle Treasury Program Concepts call",
    month: 11,
    year: 2026,
    arxiv: "https://arxiv.org/abs/2611.13260",
  },
  {
    title:
      "The JWST Weather Report from the Nearest Brown Dwarfs III: Heterogeneous Clouds and Thermochemical Instabilities as Possible Drivers of WISE 1049AB’s Spectroscopic Variability",
    author: "Natalia Oliveros-Gomez",
    otherAuthors:
     "Elena Manjavacas, Theodora Karalidi, Myrla Phillippe, Beatriz Campos Estrada, Beth Biller, Johanna M. Vos, Jacqueline Faherty, Xueqing Chen, Trent J. Dupuy, Thomas Henning, Allison M. McCarthy, Philip S. Muirhead, Elspeth K. H. Lee, Pascal Tremblin, Jasmine Ramirez, Genaro Suarez, Ben J. Sutlieff, Xianyu Tan, Nicolas Crouzet",
    journal: "ApJ",
    month: 1,
    year: 2026,
    doi: "https://doi.org/10.3847/1538-4357/ae21d9",
    ads: "https://ui.adsabs.harvard.edu/abs/2025arXiv251115667O",
  },
  {
    title:
      "A Disintegrating Rocky World Shrouded in Dust and Gas: Mid-IR Observations of K2-22b using JWST",
    author: "Nick Tusay",
    otherAuthors:
      "Jason T. Wright, Thomas G. Beatty, Steve Desch, Knicole Colón, Tushar Mittal, Hugh P. Osborn, Beatriz Campos Estrada, James E. Owen, Jessica Libby-Roberts, Arvind F. Gupta, Brad Foley, Erik Meier Valdés, Daniel J. Stevens, Ashley Herbst",
    journal: "ApJL",
    month: 7,
    year: 2025,
    doi: "https://doi.org/10.3847/2041-8213/addfd0",
    ads: "https://ui.adsabs.harvard.edu/abs/2025ApJ...987L...6T%2F",
  },
  {
    title:
      "The MSG model for cloudy sub-stellar atmospheres: A grid of self-consistent sub-stellar atmosphere models with microphysical cloud formation",
    author: "Beatriz Campos Estrada",
    otherAuthors:
      "David A. Lewis, Christiane Helling, Richard A. Booth, Francisco Ardévol Martínez, Uffe G. Jørgensen",
    journal: "A&A",
    month: 2,
    year: 2025,
    doi: "https://doi.org/10.1051/0004-6361/202451562",
    ads: "https://ui.adsabs.harvard.edu/abs/2025A&A...694A.275C",
    data: "https://doi.org/10.5281/zenodo.18507920",
    highlight: true,
  },
  {
    title:
      "A grid of self-consistent MSG (MARCS-StaticWeather-GGchem) cool stellar, sub-stellar, and exoplanetary model atmospheres",
    author: "Uffe G. Jørgensen",
    otherAuthors:
      "Flavia Amadio, Beatriz Campos Estrada, Kristian Holten Møller, Aaron D. Schneider, Thorsten Balduin, Azzurra D’Alessandro, Eftychia Symeonidou, Christiane Helling, Åke Nordlund, Peter Woitke",
    journal: "A&A",
    month: 10,
    year: 2024,
    doi: "https://doi.org/10.1051/0004-6361/202450108",
    ads: "https://ui.adsabs.harvard.edu/abs/2024A&A...690A.127J",
  },
  {
    title:
      "On the likely magnesium-iron silicate dusty tails of catastrophically evaporating rocky planets",
    author: "Beatriz Campos Estrada",
    otherAuthors:
      "James E. Owen, Marija R. Jankovic, Anna Wilson, Christiane Helling",
    journal: "MNRAS",
    month: 2,
    year: 2024,
    doi: "https://doi.org/10.1093/mnras/stae095",
    ads: "https://ui.adsabs.harvard.edu/abs/2024MNRAS.528.1249C",
    data: "https://doi.org/10.17894/ucph.bce474ac-c363-4ce5-acf5-9eaa75e53a3d",
    highlight: true,
  },
  {
    title:
      "Masses and compositions of three small planets orbiting the nearby M dwarf L231-32 (TOI-270) and the M dwarf radius valley",
    author: "V. Van Eylen",
    otherAuthors:
      "N. Astudillo-Defru, X. Bonfils, J. Livingston, T. Hirano, R. Luque, K. W. F. Lam, A. B. Justesen, J. N. Winn, D. Gandolfi, G. Nowak, E. Palle, S. Albrecht, F. Dai, Beatriz Campos Estrada, J. E. Owen, D. Foreman-Mackey, M. Fridlund, J. Korth, S. Mathur, T. Forveille, T. Mikal-Evans, H. L. M. Osborne, C. S. K. Ho, J. M. Almenara, E. Artigau, O. Barragán, S. C. C. Barros, F. Bouchy, J. Cabrera, D. A. Caldwell, D. Charbonneau, P. Chaturvedi, W. D. Cochran, S. Csizmadia, M. Damasso, X. Delfosse, J. R. De Medeiros, R. F. Dı́az, R. Doyon, M. Esposito, G. Fűrész, P. Figueira, I. Georgieva, E. Goffo, S. Grziwa, E. Guenther, A. P. Hatzes, J. M. Jenkins, P. Kabath, E. Knudstrup, D. W. Latham, B. Lavie, C. Lovis, R. E. Mennickent, S. E. Mullally, F. Murgas, N. Narita, F. A. Pepe, C. M. Persson, S. Redfield, G. R. Ricker, N. C. Santos, S. Seager, L. M. Serrano, A. M. S. Smith, A. Suárez Mascareño, J. Subjak, J. D. Twicken, S. Udry, R. Vanderspek, M. R. Zapatero Osorio",
    journal: "MNRAS",
    month: 10,
    year: 2021,
    doi: "https://doi.org/10.1093/mnras/stab2143",
    ads: "https://ui.adsabs.harvard.edu/abs/2021MNRAS.507.2154V",
  },
  {
    title: "Testing exoplanet evaporation with multitransiting systems",
    author: "James E. Owen",
    otherAuthors: "Beatriz Campos Estrada",
    journal: "MNRAS",
    month: 2,
    year: 2020,
    doi: "https://doi.org/10.1093/mnras/stz3435",
    ads: "https://ui.adsabs.harvard.edu/abs/2020MNRAS.491.5287O",
    software: "https://ascl.net/2011.015",
  },
];
