import type { TeamSeed } from "./schema";

/**
 * CLUBES — base de dados livre. Ver modelo em `teams.example.ts`.
 * `country` = código de 3 letras (ver countries.ts).
 * `rating` (0-100) define a força dos jogadores E o orçamento inicial.
 * `players` é opcional: posições em falta são geradas automaticamente.
 *
 * A DIVISÃO não se escreve aqui: no início do jogo escolhes os países e os
 * clubes mais fortes ocupam as 4 divisões; os restantes ficam na Reserva
 * (mercado de transferências, Taça e acesso à última divisão).
 */
export const TEAMS: TeamSeed[] = [{
  "id": 343,
  "name": "Union Sportive de la Médina d'Alger",
  "country": "ALG",
  "stadium": "Stade Omar Hamadi",
  "city": "Alger",
  "rating": 59,
  "capacity": 17500,
  "founded": 1937,
  "badge": "/assets/badges/club_343.png",
  "stadiumImage": "/assets/stadiums/usm-alger.jpg",
  "primaryColor": "#EE0000",
  "secondaryColor": "#080808",
  "players": [
    { "name": "Oussama Benbout", "position": "GR", "nationality": "ALG" },
    { "name": "Mohamed Idir Hadid", "position": "GR", "nationality": "ALG" },
    { "name": "Achref Abada", "position": "DEF", "nationality": "ALG" },
    { "name": "Saâdi Radouani", "position": "DEF", "nationality": "ALG" },
    { "name": "Haithem Loucif", "position": "DEF", "nationality": "ALG" },
    { "name": "Che Malone", "position": "DEF", "nationality": "CMR" },
    { "name": "Ilyes Chetti", "position": "DEF", "nationality": "ALG" },
    { "name": "Imad Eddine Azzi", "position": "DEF", "nationality": "ALG" },
    { "name": "Raouf Benguit", "position": "MED", "nationality": "ALG" },
    { "name": "Zakaria Draoui", "position": "MED", "nationality": "ALG" },
    { "name": "Aimé Tendeng", "position": "MED", "nationality": "SEN" },
    { "name": "Glody Likonza", "position": "MED", "nationality": "COD" },
    { "name": "Dhirar Bensaadallah", "position": "MED", "nationality": "ALG" },
    { "name": "Salah Eddine Bouziani", "position": "MED", "nationality": "ALG" },
    { "name": "Houssemeddine Ghacha", "position": "AV", "nationality": "ALG" },
    { "name": "Ahmed Khaldi", "position": "AV", "nationality": "ALG" },
    { "name": "Farid Boulaya", "position": "AV", "nationality": "ALG" },
    { "name": "Mohamed El Amine Ramdaoui", "position": "AV", "nationality": "ALG" },
    { "name": "Ghiles Guenaoui", "position": "AV", "nationality": "ALG" },
    { "name": "Dramane Kamagaté", "position": "AV", "nationality": "CIV" }
  ]
},
{
  "id": 344,
  "name": "Club Atlético de Madrid",
  "country": "ESP",
  "stadium": "Riyadh Air Metropolitano",
  "city": "Madrid",
  "rating": 87,
  "capacity": 70692,
  "founded": 1903,
  "badge": "/assets/badges/club_344.png",
  "primaryColor": "#CD0020",
  "secondaryColor": "#FFFFFF",
  "stadiumImage": "/assets/stadiums/atletico-madrid.jpg",
  "players": [
    {
      "name": "Jan Oblak",
      "position": "GR",
      "nationality": "SVN"
    },
    {
      "name": "Juan Musso",
      "position": "GR",
      "nationality": "ARG"
    },
    {
      "name": "Marcos Llorente",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Cristian Romero",
      "position": "DEF",
      "nationality": "ARG"
    },
    {
      "name": "Alejandro Grimaldo",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Marc Pubill",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Dávid Hancko",
      "position": "DEF",
      "nationality": "SVK"
    },
    {
      "name": "Robin Le Normand",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Álex Baena",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Pablo Barrios",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Morten Hjulmand",
      "position": "MED",
      "nationality": "DEN"
    },
    {
      "name": "Koke",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Johnny Cardoso",
      "position": "MED",
      "nationality": "USA"
    },
    {
      "name": "Rodrigo Mendoza",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Julián Álvarez",
      "position": "AV",
      "nationality": "ARG"
    },
    {
      "name": "Ademola Lookman",
      "position": "AV",
      "nationality": "NGA"
    },
    {
      "name": "Kang-In Lee",
      "position": "AV",
      "nationality": "KOR"
    },
    {
      "name": "Giuliano Simeone",
      "position": "AV",
      "nationality": "ARG"
    },
    {
      "name": "Jonathan David",
      "position": "AV",
      "nationality": "CAN"
    },
    {
      "name": "Alexander Sørloth",
      "position": "AV",
      "nationality": "NOR"
    }
  ]
},
{
  "id": 345,
  "name": "F.C. Barcelona",
  "country": "ESP",
  "stadium": "Spotify Camp Nou",
  "city": "Barcelona",
  "rating": 91,
  "capacity": 62500,
  "founded": 1899,
  "badge": "/assets/badges/club_345.png",
  "primaryColor": "#0041BD",
  "secondaryColor": "#FFC531",
  "stadiumImage": "/assets/stadiums/barcelona.jpg",
  "players": [
    {
      "name": "Joan García",
      "position": "GR",
      "nationality": "ESP"
    },
    {
      "name": "Dominik Livaković",
      "position": "GR",
      "nationality": "CRO"
    },
    {
      "name": "Pau Cubarsí",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Eric García",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Jules Koundé",
      "position": "DEF",
      "nationality": "FRA"
    },
    {
      "name": "Andreas Christensen",
      "position": "DEF",
      "nationality": "DEN"
    },
    {
      "name": "João Cancelo",
      "position": "DEF",
      "nationality": "POR"
    },
    {
      "name": "Gerard Martín",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Rodri",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Pedri",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Dani Olmo",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Frenkie de Jong",
      "position": "MED",
      "nationality": "NED"
    },
    {
      "name": "Gavi",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Marc Bernal",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Lamine Yamal",
      "position": "AV",
      "nationality": "ESP"
    },
    {
      "name": "Raphinha",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Fermín",
      "position": "AV",
      "nationality": "ESP"
    },
    {
      "name": "Anthony Gordon",
      "position": "AV",
      "nationality": "ENG"
    },
    {
      "name": "Gabriel Jesus",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Karim Adeyemi",
      "position": "AV",
      "nationality": "GER"
    }
  ]
},
{
  "id": 346,
  "name": "Real Madrid C.F.",
  "country": "ESP",
  "stadium": "Santiago Bernabéu",
  "city": "Madrid",
  "rating": 92,
  "capacity": 83186,
  "founded": 1902,
  "badge": "/assets/badges/club_346.png",
  "primaryColor": "#FFFFFF",
  "secondaryColor": "#204139",
  "stadiumImage": "/assets/stadiums/real-madrid.jpg",
  "players": [
    {
      "name": "Thibaut Courtois",
      "position": "GR",
      "nationality": "BEL"
    },
    {
      "name": "Andriy Lunin",
      "position": "GR",
      "nationality": "UKR"
    },
    {
      "name": "Éder Militão",
      "position": "DEF",
      "nationality": "BRA"
    },
    {
      "name": "Denzel Dumfries",
      "position": "DEF",
      "nationality": "NED"
    },
    {
      "name": "Marc Cucurella",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Trent Alexander-Arnold",
      "position": "DEF",
      "nationality": "ENG"
    },
    {
      "name": "Ibrahima Konaté",
      "position": "DEF",
      "nationality": "FRA"
    },
    {
      "name": "Dean Huijsen",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Jude Bellingham",
      "position": "MED",
      "nationality": "ENG"
    },
    {
      "name": "Federico Valverde",
      "position": "MED",
      "nationality": "URU"
    },
    {
      "name": "Aurélien Tchouaméni",
      "position": "MED",
      "nationality": "FRA"
    },
    {
      "name": "Bernardo Silva",
      "position": "MED",
      "nationality": "POR"
    },
    {
      "name": "Arda Güler",
      "position": "MED",
      "nationality": "TUR"
    },
    {
      "name": "Eduardo Camavinga",
      "position": "MED",
      "nationality": "FRA"
    },
    {
      "name": "Kylian Mbappé",
      "position": "AV",
      "nationality": "FRA"
    },
    {
      "name": "Vinícius Júnior",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Rodrygo",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Yan Diomandé",
      "position": "AV",
      "nationality": "CIV"
    },
    {
      "name": "Brahim Díaz",
      "position": "AV",
      "nationality": "MAR"
    },
    {
      "name": "Carlos Espí",
      "position": "AV",
      "nationality": "ESP"
    }
  ]
},
{
  "id": 347,
  "name": "Mouloudia Club d'Alger",
  "country": "ALG",
  "stadium": "Stade Olympique du 5 Juillet",
  "city": "Alger",
  "rating": 59,
  "capacity": 66000,
  "founded": 1921,
  "badge": "/assets/badges/club_347.png",
  "primaryColor": "#00843D",
  "secondaryColor": "#FFFFFF",
  "stadiumImage": "/assets/stadiums/mouloudia-club-dalger.jpg",
  "players": [
    {
      "name": "Abdelatif Ramdane",
      "position": "GR",
      "nationality": "ALG"
    },
    {
      "name": "Yassine Gourari",
      "position": "GR",
      "nationality": "FRA"
    },
    {
      "name": "Ayoub Abdellaoui",
      "position": "DEF",
      "nationality": "ALG"
    },
    {
      "name": "Ayoub Ghezala",
      "position": "DEF",
      "nationality": "ALG"
    },
    {
      "name": "Mohamed Réda Halaïmia",
      "position": "DEF",
      "nationality": "ALG"
    },
    {
      "name": "Marwane Khelif",
      "position": "DEF",
      "nationality": "ALG"
    },
    {
      "name": "Abdelkader Menezla",
      "position": "DEF",
      "nationality": "ALG"
    },
    {
      "name": "Aimen Bouguerra",
      "position": "DEF",
      "nationality": "ALG"
    },
    {
      "name": "Zinedine Ferhat",
      "position": "MED",
      "nationality": "ALG"
    },
    {
      "name": "Mohamed Zoungrana",
      "position": "MED",
      "nationality": "BFA"
    },
    {
      "name": "Mohamed Benkhemassa",
      "position": "MED",
      "nationality": "ALG"
    },
    {
      "name": "Merouane Mehdaoui",
      "position": "MED",
      "nationality": "ALG"
    },
    {
      "name": "Oussama Benhaoua",
      "position": "MED",
      "nationality": "ALG"
    },
    {
      "name": "Mohamed Islam Abdelkader",
      "position": "MED",
      "nationality": "ALG"
    },
    {
      "name": "Zakaria Naïdji",
      "position": "AV",
      "nationality": "ALG"
    },
    {
      "name": "Mohamed Saliou Bangoura",
      "position": "AV",
      "nationality": "GUI"
    },
    {
      "name": "Ali Azaizeh",
      "position": "AV",
      "nationality": "JOR"
    },
    {
      "name": "Soufiane Bayazid",
      "position": "AV",
      "nationality": "ALG"
    },
    {
      "name": "Ben Ahmed Kohili",
      "position": "AV",
      "nationality": "ALG"
    },
    {
      "name": "Siriman Konaté",
      "position": "AV",
      "nationality": "ALG"
    }
  ]
},
{
  "id": 348,
  "name": "Hapoel Be'er-Sheva",
  "country": "ISR",
  "stadium": "Turner Stadium",
  "city": "Be'er-Sheva",
  "rating": 65,
  "capacity": 16126,
  "founded": 1949,
  "badge": "/assets/badges/club_348.png",
  "primaryColor": "#F60000",
  "secondaryColor": "#FFFFFF",
  "stadiumImage": "/assets/stadiums/hapoel-beer-sheva.jpg",
  "players": [
    { "name": "Ofir Marciano", "position": "GR", "nationality": "ISR" },
    { "name": "Marco Wolff", "position": "GR", "nationality": "ARG" },
    { "name": "Pedro Amador", "position": "DEF", "nationality": "POR" },
    { "name": "Guy Mizrahi", "position": "DEF", "nationality": "ISR" },
    { "name": "Djibril Diop", "position": "DEF", "nationality": "SEN" },
    { "name": "Idan Nachmias", "position": "DEF", "nationality": "ISR" },
    { "name": "Yoan Stoyanov", "position": "DEF", "nationality": "BUL" },
    { "name": "Miguel Vítor", "position": "DEF", "nationality": "ISR" },
    { "name": "Lucas Ventura", "position": "MED", "nationality": "BRA" },
    { "name": "Dan Biton", "position": "MED", "nationality": "ISR" },
    { "name": "Eliel Peretz", "position": "MED", "nationality": "ISR" },
    { "name": "Hamode Kanaan", "position": "MED", "nationality": "ISR" },
    { "name": "Amir Ganah", "position": "MED", "nationality": "ISR" },
    { "name": "Amankwah Forson", "position": "MED", "nationality": "GHA" },
    { "name": "Igor Zlatanović", "position": "AV", "nationality": "SRB" },
    { "name": "Adrián Ugarriza", "position": "AV", "nationality": "PER" },
    { "name": "Javon East", "position": "AV", "nationality": "JAM" },
    { "name": "Zahi Ahmed", "position": "AV", "nationality": "ISR" },
    { "name": "Mohamad Abu Rumi", "position": "AV", "nationality": "ISR" },
    { "name": "João Victor", "position": "AV", "nationality": "BRA" }
  ]
},
{
  "id": 349,
  "name": "Istiqlol Dushanbe",
  "country": "TJK",
  "stadium": "Zentralniy Stadion Respublikanskiy",
  "city": "Dushanbe",
  "rating": 54,
  "capacity": 21400,
  "founded": 2007,
  "badge": "/assets/badges/club_349.png",
  "primaryColor": "#D71920",
  "secondaryColor": "#FFFFFF",
  "stadiumImage": "/assets/stadiums/istiqlol-dushanbe.jpg",
  "players": [
    { "name": "Denis Kavlinov", "position": "GR", "nationality": "RUS" },
    { "name": "Muhriddin Hasanov", "position": "GR", "nationality": "TJK" },
    { "name": "Vahdat Hanonov", "position": "DEF", "nationality": "TJK" },
    { "name": "Josip Tomašević", "position": "DEF", "nationality": "CRO" },
    { "name": "Manuchehr Safarov", "position": "DEF", "nationality": "TJK" },
    { "name": "Frane Ikić", "position": "DEF", "nationality": "CRO" },
    { "name": "Tabrez Islomov", "position": "DEF", "nationality": "TJK" },
    { "name": "Mikhail Tikhonov", "position": "DEF", "nationality": "RUS" },
    { "name": "Alisher Jalilov", "position": "MED", "nationality": "TJK" },
    { "name": "Ehson Panjshanbe", "position": "MED", "nationality": "TJK" },
    { "name": "Amirbek Juraboev", "position": "MED", "nationality": "TJK" },
    { "name": "Muhammadjon Rahimov", "position": "MED", "nationality": "TJK" },
    { "name": "Alisher Shukurov", "position": "MED", "nationality": "TJK" },
    { "name": "Alijoni Ayni", "position": "MED", "nationality": "TJK" },
    { "name": "Shahrom Samiyev", "position": "AV", "nationality": "TJK" },
    { "name": "Shervoni Mabatshoev", "position": "AV", "nationality": "TJK" },
    { "name": "Oleksiy Shchebetun", "position": "AV", "nationality": "UKR" },
    { "name": "Rustam Soirov", "position": "AV", "nationality": "TJK" },
    { "name": "Daler Sharipov", "position": "AV", "nationality": "TJK" },
    { "name": "Masrur Ghafurov", "position": "AV", "nationality": "TJK" }
  ]
},
{
  "id": 350,
  "name": "Regar-TadAZ Tursunzoda",
  "country": "TJK",
  "stadium": "TALCO Arena",
  "city": "Tursunzoda",
  "rating": 46,
  "capacity": 13770,
  "founded": 1975,
  "badge": "/assets/badges/club_350.png",
  "primaryColor": "#FFFFFF",
  "secondaryColor": "#D71920",
  "stadiumImage": "/assets/stadiums/regar-tadaz-tursunzoda.jpg",
  "players": [
    { "name": "Takam Takam", "position": "GR", "nationality": "CMR" },
    { "name": "Shahobiddin Mahmudzoda", "position": "GR", "nationality": "TJK" },
    { "name": "Bakhtiyor Kalandarov", "position": "DEF", "nationality": "TJK" },
    { "name": "Zacharie Ndongo Foé", "position": "DEF", "nationality": "CMR" },
    { "name": "Joseph Feumba", "position": "DEF", "nationality": "CMR" },
    { "name": "Sorbon Ghiyosov", "position": "DEF", "nationality": "TJK" },
    { "name": "Prince Arthur", "position": "DEF", "nationality": "GHA" },
    { "name": "Abdusamad Melikmurodov", "position": "DEF", "nationality": "TJK" },
    { "name": "Martin Ako Assomo", "position": "MED", "nationality": "CMR" },
    { "name": "Edimo Kingue", "position": "MED", "nationality": "CMR" },
    { "name": "Abdurahmon Nozimov", "position": "MED", "nationality": "TJK" },
    { "name": "Azizbek Haitov", "position": "MED", "nationality": "TJK" },
    { "name": "Abdullo Sharipov", "position": "MED", "nationality": "TJK" },
    { "name": "Daler Imomnazarov", "position": "MED", "nationality": "TJK" },
    { "name": "Nozim Babajanov", "position": "AV", "nationality": "TJK" },
    { "name": "Amirjon Safarov", "position": "AV", "nationality": "TJK" },
    { "name": "Manuel Mbollo", "position": "AV", "nationality": "CMR" },
    { "name": "Faridun Davlatov", "position": "AV", "nationality": "TJK" },
    { "name": "Sherzod Mahamadiev", "position": "AV", "nationality": "TJK" },
    { "name": "Dilovarsho Ganiev", "position": "AV", "nationality": "TJK" }
  ]
},
{
  "id": 351,
  "name": "Horoya AC",
  "country": "GUI",
  "stadium": "Stade de Yorokoguia",
  "city": "Dubréka",
  "rating": 51,
  "capacity": 5000,
  "founded": 1975,
  "badge": "/assets/badges/club_351.png",
  "stadiumImage": "/assets/stadiums/horoya-ac.jpg",
  "primaryColor": "#F6EEEE",
  "secondaryColor": "#AC2962",
  "players": [
    { "name": "Sekou Salifou Sylla", "position": "GR", "nationality": "GUI" },
    { "name": "Kerfala Sanoh", "position": "GR", "nationality": "GUI" },
    { "name": "Salif Coulibaly", "position": "DEF", "nationality": "MLI" },
    { "name": "Alsény Camara", "position": "DEF", "nationality": "GUI" },
    { "name": "Mohamed Lamine Fofana", "position": "DEF", "nationality": "GUI" },
    { "name": "M'Bemba Camara", "position": "DEF", "nationality": "GUI" },
    { "name": "Abou Mangué", "position": "DEF", "nationality": "GUI" },
    { "name": "El Jireh Nsingani", "position": "DEF", "nationality": "COD" },
    { "name": "Ismaël Camara", "position": "MED", "nationality": "GUI" },
    { "name": "Seyei Sebe Baffour", "position": "MED", "nationality": "GHA" },
    { "name": "Abdoulaye Paye Camara", "position": "MED", "nationality": "GUI" },
    { "name": "Alsény Soumah", "position": "MED", "nationality": "GUI" },
    { "name": "Aboubacar Sylla", "position": "MED", "nationality": "GUI" },
    { "name": "Lansana Sylla", "position": "MED", "nationality": "GUI" },
    { "name": "Yakhouba Barry", "position": "AV", "nationality": "GUI" },
    { "name": "Mandela Ocansey", "position": "AV", "nationality": "BFA" },
    { "name": "Daouda Camara", "position": "AV", "nationality": "GUI" },
    { "name": "Alya Touré", "position": "AV", "nationality": "GUI" },
    { "name": "Naby Soumah", "position": "AV", "nationality": "GUI" },
    { "name": "Sekou Keita", "position": "AV", "nationality": "GUI" }
  ]
},
{
  "id": 352,
  "name": "Espérance Sportive de Tunis",
  "country": "TUN",
  "stadium": "Stade Olympique Hammadi Agrebi",
  "city": "Tunis",
  "rating": 66,
  "capacity": 60000,
  "founded": 1919,
  "badge": "/assets/badges/club_352.png",
  "stadiumImage": "/assets/stadiums/esperance-tunis.jpg",
  "primaryColor": "#F6B400",
  "secondaryColor": "#080808",
  "players": [
    {
      "name": "Béchir Ben Saïd",
      "position": "GR",
      "nationality": "TUN"
    },
    {
      "name": "Montassar Essid",
      "position": "GR",
      "nationality": "TUN"
    },
    {
      "name": "Hamza Jelassi",
      "position": "DEF",
      "nationality": "TUN"
    },
    {
      "name": "Mohamed Ben Ali",
      "position": "DEF",
      "nationality": "TUN"
    },
    {
      "name": "Marouane Sahraoui",
      "position": "DEF",
      "nationality": "TUN"
    },
    {
      "name": "Mohamed Dräger",
      "position": "DEF",
      "nationality": "TUN"
    },
    {
      "name": "Adem Alilet",
      "position": "DEF",
      "nationality": "ALG"
    },
    {
      "name": "Raed Chikhaoui",
      "position": "DEF",
      "nationality": "TUN"
    },
    {
      "name": "Hadj Mahmoud",
      "position": "MED",
      "nationality": "TUN"
    },
    {
      "name": "Hamza Rafia",
      "position": "MED",
      "nationality": "TUN"
    },
    {
      "name": "Jesús Castillo",
      "position": "MED",
      "nationality": "PER"
    },
    {
      "name": "Moez Ben Haj Ali",
      "position": "MED",
      "nationality": "TUN"
    },
    {
      "name": "Abdramane Konaté",
      "position": "MED",
      "nationality": "CIV"
    },
    {
      "name": "Chiheb Jebali",
      "position": "MED",
      "nationality": "TUN"
    },
    {
      "name": "Youcef Belaïli",
      "position": "AV",
      "nationality": "ALG"
    },
    {
      "name": "Lucas Ribeiro",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Imad Faraj",
      "position": "AV",
      "nationality": "FRA"
    },
    {
      "name": "Florian Danho",
      "position": "AV",
      "nationality": "FRA"
    },
    {
      "name": "Hazem Mastouri",
      "position": "AV",
      "nationality": "TUN"
    },
    {
      "name": "Achref Jabri",
      "position": "AV",
      "nationality": "TUN"
    }
  ]
},
{
  "id": 353,
  "name": "Club Africain",
  "country": "TUN",
  "stadium": "Stade Olympique Hammadi Agrebi",
  "city": "Tunis",
  "rating": 61,
  "capacity": 60000,
  "founded": 1920,
  "badge": "/assets/badges/club_353.png",
  "stadiumImage": "/assets/stadiums/club-africain.jpg",
  "primaryColor": "#D71920",
  "secondaryColor": "#FFFFFF",
  "players": [
    {
      "name": "Abdelmouhib Chamakh",
      "position": "GR",
      "nationality": "TUN"
    },
    {
      "name": "Ghaith Yeferni",
      "position": "GR",
      "nationality": "TUN"
    },
    {
      "name": "Ghaith Zaalouni",
      "position": "DEF",
      "nationality": "TUN"
    },
    {
      "name": "Ismaïla Simpara",
      "position": "DEF",
      "nationality": "MLI"
    },
    {
      "name": "Houssem Ben Ali",
      "position": "DEF",
      "nationality": "TUN"
    },
    {
      "name": "Yassine Bouabid",
      "position": "DEF",
      "nationality": "TUN"
    },
    {
      "name": "Houssem Hassen Romdhane",
      "position": "DEF",
      "nationality": "TUN"
    },
    {
      "name": "Ghassen Mahersi",
      "position": "DEF",
      "nationality": "TUN"
    },
    {
      "name": "Aymen Harzi",
      "position": "MED",
      "nationality": "TUN"
    },
    {
      "name": "Bilel Ait-Malek",
      "position": "MED",
      "nationality": "TUN"
    },
    {
      "name": "Saidou Khan",
      "position": "MED",
      "nationality": "GAM"
    },
    {
      "name": "Mootez Zaddem",
      "position": "MED",
      "nationality": "TUN"
    },
    {
      "name": "Osama Al Shreimy",
      "position": "MED",
      "nationality": "LBY"
    },
    {
      "name": "Mohamed Sadok Mahmoud",
      "position": "MED",
      "nationality": "TUN"
    },
    {
      "name": "Haykeul Chikhaoui",
      "position": "AV",
      "nationality": "TUN"
    },
    {
      "name": "Hamza Khadhraoui",
      "position": "AV",
      "nationality": "TUN"
    },
    {
      "name": "Philippe Kinzumbi",
      "position": "AV",
      "nationality": "COD"
    },
    {
      "name": "Bassem Srarfi",
      "position": "AV",
      "nationality": "TUN"
    },
    {
      "name": "Oussema Bouguerra",
      "position": "AV",
      "nationality": "TUN"
    },
    {
      "name": "Taddeus Nkeng",
      "position": "AV",
      "nationality": "CMR"
    }
  ]
},
{
  "id": 354,
  "name": "Club Sportif Sfaxien",
  "country": "TUN",
  "stadium": "Stade Taïeb Mhiri",
  "city": "Sfax",
  "rating": 62,
  "capacity": 18000,
  "founded": 1928,
  "badge": "/assets/badges/club_354.png",
  "stadiumImage": "/assets/stadiums/cs-sfaxien.jpg",
  "primaryColor": "#000000",
  "secondaryColor": "#FFFFFF",
  "players": [
    {
      "name": "Aymen Dahmen",
      "position": "GR",
      "nationality": "TUN"
    },
    {
      "name": "Abdessalem Hallaoui",
      "position": "GR",
      "nationality": "TUN"
    },
    {
      "name": "Ali Maâloul",
      "position": "DEF",
      "nationality": "TUN"
    },
    {
      "name": "Hamza Mathlouthi",
      "position": "DEF",
      "nationality": "TUN"
    },
    {
      "name": "Kévin Mondeko",
      "position": "DEF",
      "nationality": "COD"
    },
    {
      "name": "Hichem Baccar",
      "position": "DEF",
      "nationality": "TUN"
    },
    {
      "name": "Rayen Derbali",
      "position": "DEF",
      "nationality": "TUN"
    },
    {
      "name": "Youssef Habchia",
      "position": "DEF",
      "nationality": "TUN"
    },
    {
      "name": "Jacques Mbé",
      "position": "MED",
      "nationality": "CMR"
    },
    {
      "name": "Hasamadou Ouédraogo",
      "position": "MED",
      "nationality": "BFA"
    },
    {
      "name": "Mohamed Trabelsi",
      "position": "MED",
      "nationality": "TUN"
    },
    {
      "name": "Ghaith Sghaier",
      "position": "MED",
      "nationality": "TUN"
    },
    {
      "name": "Mohamed Absi",
      "position": "MED",
      "nationality": "TUN"
    },
    {
      "name": "Mohamed Amine Ben Ncir",
      "position": "MED",
      "nationality": "TUN"
    },
    {
      "name": "Iyed Belwafi",
      "position": "AV",
      "nationality": "TUN"
    },
    {
      "name": "Moemen Rahmani",
      "position": "AV",
      "nationality": "TUN"
    },
    {
      "name": "Travis Mutyaba",
      "position": "AV",
      "nationality": "UGA"
    },
    {
      "name": "Emmanuel Ogbole",
      "position": "AV",
      "nationality": "NGA"
    },
    {
      "name": "Walid Dhouib",
      "position": "AV",
      "nationality": "TUN"
    },
    {
      "name": "Boua Diarra",
      "position": "AV",
      "nationality": "MLI"
    }
  ]
}
,
{
  "id": 355,
  "name": "ASC Kara",
  "country": "TOG",
  "stadium": "Stade Municipal de Kara",
  "city": "Kara",
  "rating": 52,
  "capacity": 10000,
  "founded": 1997,
  "badge": "/assets/badges/club_355.png",
  "stadiumImage": "/assets/stadiums/asc-kara.jpg",
  "primaryColor": "#164B9B",
  "secondaryColor": "#FFFFFF",
  "players": [
    {
      "name": "Abdoul Essowavana",
      "position": "GR",
      "nationality": "TOG"
    },
    {
      "name": "Mensah Ekoué",
      "position": "GR",
      "nationality": "TOG"
    },
    {
      "name": "Amoudane Ouro-Ayeva",
      "position": "DEF",
      "nationality": "TOG"
    },
    {
      "name": "Mèche Coulibaly",
      "position": "DEF",
      "nationality": "CIV"
    },
    {
      "name": "Jean-Paul Sonhaye",
      "position": "DEF",
      "nationality": "TOG"
    },
    {
      "name": "Asbate Harouna",
      "position": "DEF",
      "nationality": "TOG"
    },
    {
      "name": "Benoît Amédomé",
      "position": "DEF",
      "nationality": "TOG"
    },
    {
      "name": "Lucien Djassayo",
      "position": "DEF",
      "nationality": "TOG"
    },
    {
      "name": "Moussa Marone",
      "position": "MED",
      "nationality": "SEN"
    },
    {
      "name": "Kokouvi Amékoudji",
      "position": "MED",
      "nationality": "TOG"
    },
    {
      "name": "Jules Aziamale",
      "position": "MED",
      "nationality": "TOG"
    },
    {
      "name": "Marouf Ouro-Tagba",
      "position": "MED",
      "nationality": "TOG"
    },
    {
      "name": "Essotolom Abalo",
      "position": "MED",
      "nationality": "TOG"
    },
    {
      "name": "César Sohoumé",
      "position": "MED",
      "nationality": "TOG"
    },
    {
      "name": "Bilali Akoro",
      "position": "AV",
      "nationality": "TOG"
    },
    {
      "name": "Abdoul Razak Coulibaly",
      "position": "AV",
      "nationality": "MLI"
    },
    {
      "name": "Napo Sonhaye",
      "position": "AV",
      "nationality": "TOG"
    },
    {
      "name": "Savant De Souza",
      "position": "AV",
      "nationality": "TOG"
    },
    {
      "name": "Enock Assigno",
      "position": "AV",
      "nationality": "TOG"
    },
    {
      "name": "Ezéchiel Okotou",
      "position": "AV",
      "nationality": "BEN"
    }
  ]
},
{
  "id": 356,
  "name": "Buriram United",
  "country": "THA",
  "stadium": "Chang Arena",
  "city": "Buriram",
  "rating": 65,
  "capacity": 32600,
  "founded": 1970,
  "badge": "/assets/badges/club_356.png",
  "primaryColor": "#002062",
  "secondaryColor": "#FFFFFF",
  "stadiumImage": "/assets/stadiums/buriram-united.jpg",
  "players": [
    {
      "name": "Neil Etheridge",
      "position": "GR",
      "nationality": "PHI"
    },
    {
      "name": "Chatchai Bootprom",
      "position": "GR",
      "nationality": "THA"
    },
    {
      "name": "Nathan",
      "position": "DEF",
      "nationality": "BRA"
    },
    {
      "name": "Theerathon Bunmathan",
      "position": "DEF",
      "nationality": "THA"
    },
    {
      "name": "Kingsley Schindler",
      "position": "DEF",
      "nationality": "GHA"
    },
    {
      "name": "Lucas",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Caju",
      "position": "DEF",
      "nationality": "BRA"
    },
    {
      "name": "Uroš Radaković",
      "position": "DEF",
      "nationality": "SRB"
    },
    {
      "name": "Sebas Moyano",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Goran Čaušić",
      "position": "MED",
      "nationality": "SRB"
    },
    {
      "name": "Toni Moya",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Darlan Mendes",
      "position": "MED",
      "nationality": "BRA"
    },
    {
      "name": "Kenny Dougall",
      "position": "MED",
      "nationality": "AUS"
    },
    {
      "name": "Vukan Savićević",
      "position": "MED",
      "nationality": "MNE"
    },
    {
      "name": "Bissoli",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Paulinho",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Stefan Schimmer",
      "position": "AV",
      "nationality": "GER"
    },
    {
      "name": "Alexandru Tudorie",
      "position": "AV",
      "nationality": "ROU"
    },
    {
      "name": "Supachai Chaided",
      "position": "AV",
      "nationality": "THA"
    },
    {
      "name": "Anan Yodsangwal",
      "position": "AV",
      "nationality": "THA"
    }
  ]
},
{
  "id": 357,
  "name": "BG Pathum United",
  "country": "THA",
  "stadium": "True BG Stadium",
  "city": "Pathum Thani",
  "rating": 60,
  "capacity": 15114,
  "founded": 2006,
  "badge": "/assets/badges/club_357.png",
  "primaryColor": "#005BAC",
  "secondaryColor": "#FFFFFF",
  "stadiumImage": "/assets/stadiums/bg-pathum-united.jpg",
  "players": [
    {
      "name": "Saranon Anu-in",
      "position": "GR",
      "nationality": "THA"
    },
    {
      "name": "Issarapong Waewdee",
      "position": "GR",
      "nationality": "THA"
    },
    {
      "name": "Takahiro Yanagi",
      "position": "DEF",
      "nationality": "JPN"
    },
    {
      "name": "Fabio Kaufmann",
      "position": "DEF",
      "nationality": "GER"
    },
    {
      "name": "Yeferson Quintana",
      "position": "DEF",
      "nationality": "URU"
    },
    {
      "name": "Elias Dolah",
      "position": "DEF",
      "nationality": "THA"
    },
    {
      "name": "Marko Nikolić",
      "position": "DEF",
      "nationality": "SRB"
    },
    {
      "name": "Kritsada Kaman",
      "position": "DEF",
      "nationality": "THA"
    },
    {
      "name": "Lucas Andersen",
      "position": "MED",
      "nationality": "DEN"
    },
    {
      "name": "Ryan Edwards",
      "position": "MED",
      "nationality": "AUS"
    },
    {
      "name": "Anthony Belmonte",
      "position": "MED",
      "nationality": "FRA"
    },
    {
      "name": "Sarach Yooyen",
      "position": "MED",
      "nationality": "THA"
    },
    {
      "name": "Pasqual Verkamp",
      "position": "MED",
      "nationality": "THA"
    },
    {
      "name": "Akarapong Pumwiset",
      "position": "MED",
      "nationality": "THA"
    },
    {
      "name": "Chanathip Songkrasin",
      "position": "AV",
      "nationality": "THA"
    },
    {
      "name": "Raniel",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Patrik Gustavsson",
      "position": "AV",
      "nationality": "THA"
    },
    {
      "name": "Ashley Coffey",
      "position": "AV",
      "nationality": "ENG"
    },
    {
      "name": "João Magno",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Matheus Costa",
      "position": "AV",
      "nationality": "BRA"
    }
  ]
},
{
  "id": 358,
  "name": "Port FC",
  "country": "THA",
  "stadium": "Port Authority of Thailand Stadium",
  "city": "Bangkok",
  "rating": 59,
  "capacity": 8000,
  "founded": 1967,
  "badge": "/assets/badges/club_358.png",
  "primaryColor": "#F58220",
  "secondaryColor": "#002D62",
  "stadiumImage": "/assets/stadiums/port-fc.jpg",
  "players": [
    {
      "name": "Michael Falkesgaard",
      "position": "GR",
      "nationality": "PHI"
    },
    {
      "name": "Somporn Yos",
      "position": "GR",
      "nationality": "THA"
    },
    {
      "name": "Erik Sviatchenko",
      "position": "DEF",
      "nationality": "DEN"
    },
    {
      "name": "Noboru Shimura",
      "position": "DEF",
      "nationality": "JPN"
    },
    {
      "name": "Matheus Lins",
      "position": "DEF",
      "nationality": "BRA"
    },
    {
      "name": "Asnawi Mangkualam",
      "position": "DEF",
      "nationality": "IDN"
    },
    {
      "name": "Marcel Scalese",
      "position": "DEF",
      "nationality": "BRA"
    },
    {
      "name": "Manuel Bihr",
      "position": "DEF",
      "nationality": "THA"
    },
    {
      "name": "Kaká Mendes",
      "position": "MED",
      "nationality": "BRA"
    },
    {
      "name": "Lucas Tocantins",
      "position": "MED",
      "nationality": "BRA"
    },
    {
      "name": "Sivakorn Tiatrakul",
      "position": "MED",
      "nationality": "THA"
    },
    {
      "name": "Carlos Jatobá",
      "position": "MED",
      "nationality": "BRA"
    },
    {
      "name": "Essam Al-Subhi",
      "position": "MED",
      "nationality": "OMA"
    },
    {
      "name": "Seksan Ratree",
      "position": "MED",
      "nationality": "THA"
    },
    {
      "name": "Rui Costa",
      "position": "AV",
      "nationality": "POR"
    },
    {
      "name": "Ruan Ribeiro",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Teerasak Poeiphimai",
      "position": "AV",
      "nationality": "THA"
    },
    {
      "name": "Bruno Moreira",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Anuson Adomsook",
      "position": "AV",
      "nationality": "THA"
    },
    {
      "name": "Thasuchon Sailada",
      "position": "AV",
      "nationality": "THA"
    }
  ]
},
{
  "id": 359,
  "name": "Ratchaburi Mitr Phol FC",
  "country": "THA",
  "stadium": "Ratchaburi Stadium",
  "city": "Ratchaburi",
  "rating": 62,
  "capacity": 10000,
  "founded": 2004,
  "badge": "/assets/badges/club_359.png",
  "primaryColor": "#F36C21",
  "secondaryColor": "#FFFFFF",
  "stadiumImage": "/assets/stadiums/ratchaburi-mitr-phol-fc.jpg",
  "players": [
    {
      "name": "Kampol Pathomakkakul",
      "position": "GR",
      "nationality": "THA"
    },
    {
      "name": "Nopphon Lakhonphon",
      "position": "GR",
      "nationality": "THA"
    },
    {
      "name": "Pablo Insua",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Sai Van Wermeskerken",
      "position": "DEF",
      "nationality": "JPN"
    },
    {
      "name": "Jonathan Khemdee",
      "position": "DEF",
      "nationality": "THA"
    },
    {
      "name": "Kevin Deeromram",
      "position": "DEF",
      "nationality": "THA"
    },
    {
      "name": "Jesse Curran",
      "position": "DEF",
      "nationality": "PHI"
    },
    {
      "name": "Tarek Aggoun",
      "position": "DEF",
      "nationality": "FRA"
    },
    {
      "name": "Roque Mesa",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Jonathan Viera",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Ekanit Panya",
      "position": "MED",
      "nationality": "THA"
    },
    {
      "name": "Thanawat Suengchitthawon",
      "position": "MED",
      "nationality": "THA"
    },
    {
      "name": "Scott Allardice",
      "position": "MED",
      "nationality": "SCO"
    },
    {
      "name": "Njiva Rakotoharimalala",
      "position": "MED",
      "nationality": "MAD"
    },
    {
      "name": "Robert Žulj",
      "position": "AV",
      "nationality": "AUT"
    },
    {
      "name": "Rafael Bilu",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Bruno Mendes",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Tana",
      "position": "AV",
      "nationality": "ESP"
    },
    {
      "name": "Jordan Gele",
      "position": "AV",
      "nationality": "FRA"
    },
    {
      "name": "Gleyson",
      "position": "AV",
      "nationality": "BRA"
    }
  ]
},
{
  "id": 360,
  "name": "FC Lugano",
  "country": "SUI",
  "stadium": "Lugano Arena",
  "city": "Lugano",
  "rating": 68,
  "capacity": 8793,
  "founded": 2003,
  "badge": "/assets/badges/club_360.png",
  "primaryColor": "#000000",
  "secondaryColor": "#FFFFFF",
  "stadiumImage": "/assets/stadiums/fc-lugano.jpg",
  "players": [
    {
      "name": "David Von Ballmoos",
      "position": "GR",
      "nationality": "SUI"
    },
    {
      "name": "Felix Gebhardt",
      "position": "GR",
      "nationality": "GER"
    },
    {
      "name": "Mattia Zanotti",
      "position": "DEF",
      "nationality": "ITA"
    },
    {
      "name": "Antonios Papadopoulos",
      "position": "DEF",
      "nationality": "GER"
    },
    {
      "name": "Hannes Delcroix",
      "position": "DEF",
      "nationality": "HAI"
    },
    {
      "name": "Lukas Mai",
      "position": "DEF",
      "nationality": "GER"
    },
    {
      "name": "Ezgjan Alioski",
      "position": "DEF",
      "nationality": "MKD"
    },
    {
      "name": "Martim Marques",
      "position": "DEF",
      "nationality": "POR"
    },
    {
      "name": "Anto Grgic",
      "position": "MED",
      "nationality": "SUI"
    },
    {
      "name": "Uran Bislimi",
      "position": "MED",
      "nationality": "SUI"
    },
    {
      "name": "Yanis Cimignani",
      "position": "MED",
      "nationality": "FRA"
    },
    {
      "name": "Daniel Dos Santos",
      "position": "MED",
      "nationality": "SUI"
    },
    {
      "name": "Elias Pihlström",
      "position": "MED",
      "nationality": "SWE"
    },
    {
      "name": "Ahmed Kendouci",
      "position": "MED",
      "nationality": "ALG"
    },
    {
      "name": "Renato Steffen",
      "position": "AV",
      "nationality": "SUI"
    },
    {
      "name": "Kevin Behrens",
      "position": "AV",
      "nationality": "GER"
    },
    {
      "name": "Beckham Castro",
      "position": "AV",
      "nationality": "COL"
    },
    {
      "name": "Dereck Moncada",
      "position": "AV",
      "nationality": "HON"
    },
    {
      "name": "Albian Ajeti",
      "position": "AV",
      "nationality": "SUI"
    },
    {
      "name": "Claudio Cassano",
      "position": "AV",
      "nationality": "ITA"
    }
  ]
},
{
  "id": 361,
  "name": "FC Thun Berner Oberland",
  "country": "SUI",
  "stadium": "Stockhorn Arena",
  "city": "Thun",
  "rating": 63,
  "capacity": 10014,
  "founded": 1898,
  "badge": "/assets/badges/club_361.png",
  "primaryColor": "#E2001A",
  "secondaryColor": "#FFFFFF",
  "stadiumImage": "/assets/stadiums/fc-thun.jpg",
  "players": [
    {
      "name": "Niklas Steffen",
      "position": "GR",
      "nationality": "SUI"
    },
    {
      "name": "Tim Spycher",
      "position": "GR",
      "nationality": "SUI"
    },
    {
      "name": "Fabio Fehr",
      "position": "DEF",
      "nationality": "SUI"
    },
    {
      "name": "Nicolas Bürgy",
      "position": "DEF",
      "nationality": "SUI"
    },
    {
      "name": "Genís Montolio",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Marco Bürki",
      "position": "DEF",
      "nationality": "SUI"
    },
    {
      "name": "Jan Bamert",
      "position": "DEF",
      "nationality": "SUI"
    },
    {
      "name": "Nassim Zoukit",
      "position": "DEF",
      "nationality": "SUI"
    },
    {
      "name": "Mattias Käit",
      "position": "MED",
      "nationality": "EST"
    },
    {
      "name": "Nils Reichmuth",
      "position": "MED",
      "nationality": "CHI"
    },
    {
      "name": "Tom Strannegård",
      "position": "MED",
      "nationality": "SWE"
    },
    {
      "name": "Justin Roth",
      "position": "MED",
      "nationality": "SUI"
    },
    {
      "name": "Fabio Saiz",
      "position": "MED",
      "nationality": "SUI"
    },
    {
      "name": "Nico Maier",
      "position": "MED",
      "nationality": "SUI"
    },
    {
      "name": "Brighton Labeau",
      "position": "AV",
      "nationality": "MTQ"
    },
    {
      "name": "Furkan Dursun",
      "position": "AV",
      "nationality": "AUT"
    },
    {
      "name": "Noah Christoffersson",
      "position": "AV",
      "nationality": "SWE"
    },
    {
      "name": "Marc Gutbub",
      "position": "AV",
      "nationality": "SUI"
    },
    {
      "name": "Riccardo Braschi",
      "position": "AV",
      "nationality": "ITA"
    },
    {
      "name": "Simon Lengen",
      "position": "AV",
      "nationality": "SUI"
    }
  ]
},
{
  "id": 362,
  "name": "Homs Al-Fidaa Sports Club",
  "country": "SYR",
  "stadium": "Khalid bin Al-Walid Stadium",
  "city": "Homs",
  "rating": 49,
  "capacity": 38000,
  "founded": 1937,
  "badge": "/assets/badges/club_362.png",
  "primaryColor": "#D71920",
  "secondaryColor": "#FFFFFF",
  "stadiumImage": "/assets/stadiums/homs-al-fidaa.jpg",
  "players": [
    {
      "name": "Mahdi Assi",
      "position": "GR",
      "nationality": "PLE"
    },
    {
      "name": "Khaled Ibrahim",
      "position": "GR",
      "nationality": "SYR"
    },
    {
      "name": "Franck Atsama",
      "position": "DEF",
      "nationality": "CMR"
    },
    {
      "name": "Youssef Al-Hamwi",
      "position": "DEF",
      "nationality": "SYR"
    },
    {
      "name": "Khattab Mishleb",
      "position": "DEF",
      "nationality": "SYR"
    },
    {
      "name": "Moussa Farawi",
      "position": "DEF",
      "nationality": "PLE"
    },
    {
      "name": "Moutasem Shofan",
      "position": "DEF",
      "nationality": "SYR"
    },
    {
      "name": "Feras Al-Kurdi",
      "position": "DEF",
      "nationality": "SYR"
    },
    {
      "name": "Edwin Laszo",
      "position": "MED",
      "nationality": "COL"
    },
    {
      "name": "Kamel Hmeisha",
      "position": "MED",
      "nationality": "SYR"
    },
    {
      "name": "Ahmed Kollab",
      "position": "MED",
      "nationality": "PLE"
    },
    {
      "name": "Sobhi Shofan",
      "position": "MED",
      "nationality": "SYR"
    },
    {
      "name": "Mahmoud Mhanna",
      "position": "MED",
      "nationality": "SYR"
    },
    {
      "name": "Ibrahim Khalil",
      "position": "MED",
      "nationality": "SYR"
    },
    {
      "name": "Will Viana",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Francisco Politino",
      "position": "AV",
      "nationality": "PLE"
    },
    {
      "name": "Muhamed Alghoul",
      "position": "AV",
      "nationality": "CRO"
    },
    {
      "name": "Horso Muaku",
      "position": "AV",
      "nationality": "COD"
    },
    {
      "name": "Abdulrahman Barakat",
      "position": "AV",
      "nationality": "SYR"
    },
    {
      "name": "Blaise Fuh Ndiforchu",
      "position": "AV",
      "nationality": "CMR"
    }
  ]
},
{
  "id": 363,
  "name": "Al-Ahli Sports Club of Aleppo",
  "country": "SYR",
  "stadium": "Aleppo International Stadium",
  "city": "Aleppo",
  "rating": 52,
  "capacity": 75000,
  "founded": 1949,
  "badge": "/assets/badges/club_363.png",
  "primaryColor": "#C8102E",
  "secondaryColor": "#FFFFFF",
  "stadiumImage": "/assets/stadiums/al-ahli-aleppo.jpg",
  "players": [
    {
      "name": "Shaher Al-Shakir",
      "position": "GR",
      "nationality": "SYR"
    },
    {
      "name": "Khaled Haj Othman",
      "position": "GR",
      "nationality": "SYR"
    },
    {
      "name": "Sori Mané",
      "position": "DEF",
      "nationality": "GNB"
    },
    {
      "name": "Zakaria Hannan",
      "position": "DEF",
      "nationality": "SYR"
    },
    {
      "name": "Jordan",
      "position": "DEF",
      "nationality": "BRA"
    },
    {
      "name": "Abdallah Al-Shami",
      "position": "DEF",
      "nationality": "SYR"
    },
    {
      "name": "Ali Al-Rina",
      "position": "DEF",
      "nationality": "SYR"
    },
    {
      "name": "Hamza Al-Kurdi",
      "position": "DEF",
      "nationality": "SYR"
    },
    {
      "name": "Anas Dahhan",
      "position": "MED",
      "nationality": "SYR"
    },
    {
      "name": "Mohamad Rihanieh",
      "position": "MED",
      "nationality": "SYR"
    },
    {
      "name": "Ahmad Al-Sebaie",
      "position": "MED",
      "nationality": "QAT"
    },
    {
      "name": "Ahmad Ashkar",
      "position": "MED",
      "nationality": "SYR"
    },
    {
      "name": "Hasan Dahhan",
      "position": "MED",
      "nationality": "SYR"
    },
    {
      "name": "Mazen Al-Shalat",
      "position": "MED",
      "nationality": "SYR"
    },
    {
      "name": "Alef Firmino",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Ahmad Al-Ahmad",
      "position": "AV",
      "nationality": "SYR"
    },
    {
      "name": "Maicon Silva",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Abdulrahman Al-Hussein",
      "position": "AV",
      "nationality": "SYR"
    },
    {
      "name": "Ahmad Saqan",
      "position": "AV",
      "nationality": "SYR"
    },
    {
      "name": "Mohamad Darweesh",
      "position": "AV",
      "nationality": "SYR"
    }
  ]
},
{
  "id": 364,
  "name": "U Craiova 1948 CS",
  "country": "ROU",
  "stadium": "Ion Oblemenco",
  "city": "Craiova",
  "rating": 64,
  "capacity": 30983,
  "founded": 1948,
  "badge": "/assets/badges/club_364.png",
  "primaryColor": "#FFFFFF",
  "secondaryColor": "#00529B",
  "stadiumImage": "/assets/stadiums/u-craiova-1948-cs.jpg",
  "players": [
    {
      "name": "Laurenţiu Popescu",
      "position": "GR",
      "nationality": "ROU"
    },
    {
      "name": "Răzvan Sava",
      "position": "GR",
      "nationality": "ROU"
    },
    {
      "name": "Carlos Mora",
      "position": "DEF",
      "nationality": "CRC"
    },
    {
      "name": "Nicuşor Bancu",
      "position": "DEF",
      "nationality": "ROU"
    },
    {
      "name": "Vladimir Screciu",
      "position": "DEF",
      "nationality": "ROU"
    },
    {
      "name": "Oleksandr Romanchuk",
      "position": "DEF",
      "nationality": "UKR"
    },
    {
      "name": "Adrian Rus",
      "position": "DEF",
      "nationality": "ROU"
    },
    {
      "name": "Samuel Teles",
      "position": "DEF",
      "nationality": "POR"
    },
    {
      "name": "Alexandru Cicâldău",
      "position": "MED",
      "nationality": "ROU"
    },
    {
      "name": "Tudor Băluţă",
      "position": "MED",
      "nationality": "ROU"
    },
    {
      "name": "João Lameira",
      "position": "MED",
      "nationality": "POR"
    },
    {
      "name": "David Matei",
      "position": "MED",
      "nationality": "ROU"
    },
    {
      "name": "Alexandru Creţu",
      "position": "MED",
      "nationality": "ROU"
    },
    {
      "name": "Baptiste Roux",
      "position": "MED",
      "nationality": "FRA"
    },
    {
      "name": "Ştefan Baiaram",
      "position": "AV",
      "nationality": "ROU"
    },
    {
      "name": "Assad Al Hamlawi",
      "position": "AV",
      "nationality": "PLE"
    },
    {
      "name": "Steven Nsimba",
      "position": "AV",
      "nationality": "FRA"
    },
    {
      "name": "Simon Elisor",
      "position": "AV",
      "nationality": "FRA"
    },
    {
      "name": "Heriberto Tavares",
      "position": "AV",
      "nationality": "CPV"
    },
    {
      "name": "Monday Etim",
      "position": "AV",
      "nationality": "NGA"
    }
  ]
},
{
  "id": 365,
  "name": "Al-Nassr",
  "country": "KSA",
  "stadium": "King Saud University Stadium",
  "city": "Riyadh",
  "rating": 82,
  "capacity": 26004,
  "founded": 1955,
  "badge": "/assets/badges/club_365.png",
  "primaryColor": "#F6D900",
  "secondaryColor": "#1B3A70",
  "stadiumImage": "/assets/stadiums/al-nassr.jpg",
  "players": [
    {
      "name": "Bento",
      "position": "GR",
      "nationality": "BRA"
    },
    {
      "name": "Nawaf Al-Aqidi",
      "position": "GR",
      "nationality": "KSA"
    },
    {
      "name": "Íñigo Martínez",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Mohamed Simakan",
      "position": "DEF",
      "nationality": "FRA"
    },
    {
      "name": "Abdulelah Al-Amri",
      "position": "DEF",
      "nationality": "KSA"
    },
    {
      "name": "Nawaf Boushal",
      "position": "DEF",
      "nationality": "KSA"
    },
    {
      "name": "Sultan Al-Ghannam",
      "position": "DEF",
      "nationality": "KSA"
    },
    {
      "name": "Ayman Yahya",
      "position": "DEF",
      "nationality": "KSA"
    },
    {
      "name": "Kingsley Coman",
      "position": "MED",
      "nationality": "FRA"
    },
    {
      "name": "Samú",
      "position": "MED",
      "nationality": "POR"
    },
    {
      "name": "Ângelo",
      "position": "MED",
      "nationality": "BRA"
    },
    {
      "name": "Abdullah Al-Khaibari",
      "position": "MED",
      "nationality": "KSA"
    },
    {
      "name": "Abdulrahman Ghareeb",
      "position": "MED",
      "nationality": "KSA"
    },
    {
      "name": "Saad Al-Nasser",
      "position": "MED",
      "nationality": "KSA"
    },
    {
      "name": "Sadio Mané",
      "position": "AV",
      "nationality": "SEN"
    },
    {
      "name": "João Félix",
      "position": "AV",
      "nationality": "POR"
    },
    {
      "name": "Cristiano Ronaldo",
      "position": "AV",
      "nationality": "POR"
    },
    {
      "name": "Abdullah Al-Hamddan",
      "position": "AV",
      "nationality": "KSA"
    },
    {
      "name": "Mohammed Marran",
      "position": "AV",
      "nationality": "KSA"
    },
    {
      "name": "Rakan Al-Ghamdi",
      "position": "AV",
      "nationality": "KSA"
    }
  ]
},
{
  "id": 366,
  "name": "Al-Hilal",
  "country": "KSA",
  "stadium": "Kingdom Arena",
  "city": "Riyadh",
  "rating": 84,
  "capacity": 26090,
  "founded": 1957,
  "badge": "/assets/badges/club_366.png",
  "primaryColor": "#0057B8",
  "secondaryColor": "#D5D5DE",
  "stadiumImage": "/assets/stadiums/al-hilal.jpg",
  "players": [
    {
      "name": "Yassine Bounou",
      "position": "GR",
      "nationality": "MAR"
    },
    {
      "name": "Mohammed Al-Owais",
      "position": "GR",
      "nationality": "KSA"
    },
    {
      "name": "Théo Hernández",
      "position": "DEF",
      "nationality": "FRA"
    },
    {
      "name": "Kalidou Koulibaly",
      "position": "DEF",
      "nationality": "SEN"
    },
    {
      "name": "Hassan Tambakti",
      "position": "DEF",
      "nationality": "KSA"
    },
    {
      "name": "Yusuf Akçiçek",
      "position": "DEF",
      "nationality": "TUR"
    },
    {
      "name": "Moteb Al-Harbi",
      "position": "DEF",
      "nationality": "KSA"
    },
    {
      "name": "Mohammed Mahzari",
      "position": "DEF",
      "nationality": "KSA"
    },
    {
      "name": "Sergej Milinković-Savić",
      "position": "MED",
      "nationality": "SRB"
    },
    {
      "name": "Rúben Neves",
      "position": "MED",
      "nationality": "POR"
    },
    {
      "name": "Salem Al-Dawsari",
      "position": "MED",
      "nationality": "KSA"
    },
    {
      "name": "Mohammed Kanno",
      "position": "MED",
      "nationality": "KSA"
    },
    {
      "name": "Saïmon Bouabré",
      "position": "MED",
      "nationality": "FRA"
    },
    {
      "name": "Nasser Al-Dawsari",
      "position": "MED",
      "nationality": "KSA"
    },
    {
      "name": "Gabriel Martinelli",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Ollie Watkins",
      "position": "AV",
      "nationality": "ENG"
    },
    {
      "name": "Crysencio Summerville",
      "position": "AV",
      "nationality": "NED"
    },
    {
      "name": "Sultan Mandash",
      "position": "AV",
      "nationality": "KSA"
    },
    {
      "name": "Mohamed Meïté",
      "position": "AV",
      "nationality": "FRA"
    },
    {
      "name": "Abdullah Al-Enezi",
      "position": "AV",
      "nationality": "KSA"
    }
  ]
},
{
  "id": 367,
  "name": "Al-Ittihad",
  "country": "KSA",
  "stadium": "King Abdullah Sports City",
  "city": "Jeddah",
  "rating": 80,
  "capacity": 66345,
  "founded": 1927,
  "badge": "/assets/badges/club_367.png",
  "primaryColor": "#F5C400",
  "secondaryColor": "#111111",
  "stadiumImage": "/assets/stadiums/al-ittihad.jpg",
  "players": [
    {
      "name": "Predrag Rajković",
      "position": "GR",
      "nationality": "SRB"
    },
    {
      "name": "Mohammed Al-Absi",
      "position": "GR",
      "nationality": "KSA"
    },
    {
      "name": "Danilo Pereira",
      "position": "DEF",
      "nationality": "POR"
    },
    {
      "name": "Muhannad Al-Shanqiti",
      "position": "DEF",
      "nationality": "KSA"
    },
    {
      "name": "Faris Abdi",
      "position": "DEF",
      "nationality": "KSA"
    },
    {
      "name": "Hassan Kadesh",
      "position": "DEF",
      "nationality": "KSA"
    },
    {
      "name": "Jan-Carlo Simić",
      "position": "DEF",
      "nationality": "SRB"
    },
    {
      "name": "Ahmed Sharahili",
      "position": "DEF",
      "nationality": "KSA"
    },
    {
      "name": "Houssem Aouar",
      "position": "MED",
      "nationality": "ALG"
    },
    {
      "name": "Richard Ríos",
      "position": "MED",
      "nationality": "COL"
    },
    {
      "name": "Mahamadou Doumbia",
      "position": "MED",
      "nationality": "MLI"
    },
    {
      "name": "Dion Lopy",
      "position": "MED",
      "nationality": "SEN"
    },
    {
      "name": "Mukhtar Ali",
      "position": "MED",
      "nationality": "KSA"
    },
    {
      "name": "Ahmed Al-Ghamdi",
      "position": "MED",
      "nationality": "KSA"
    },
    {
      "name": "Steven Bergwijn",
      "position": "AV",
      "nationality": "NED"
    },
    {
      "name": "Georginio Wijnaldum",
      "position": "AV",
      "nationality": "NED"
    },
    {
      "name": "Youssef En-Nesyri",
      "position": "AV",
      "nationality": "MAR"
    },
    {
      "name": "Roger Fernandes",
      "position": "AV",
      "nationality": "POR"
    },
    {
      "name": "George Ilenikhena",
      "position": "AV",
      "nationality": "NGA"
    },
    {
      "name": "Marwan Al-Sahafi",
      "position": "AV",
      "nationality": "KSA"
    }
  ]
},
{
  "id": 368,
  "name": "Al-Qadsiah",
  "country": "KSA",
  "stadium": "Prince Mohammed bin Fahd Stadium",
  "city": "Khobar",
  "rating": 76,
  "capacity": 26000,
  "founded": 1967,
  "badge": "/assets/badges/club_368.png",
  "primaryColor": "#AC0818",
  "secondaryColor": "#FFE600",
  "stadiumImage": "/assets/stadiums/al-qadsiah.jpg",
  "players": [
    {
      "name": "Koen Casteels",
      "position": "GR",
      "nationality": "BEL"
    },
    {
      "name": "Ahmed Al-Kassar",
      "position": "GR",
      "nationality": "KSA"
    },
    {
      "name": "Nacho",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Nahitan Nández",
      "position": "DEF",
      "nationality": "URU"
    },
    {
      "name": "Gastón Álvarez",
      "position": "DEF",
      "nationality": "URU"
    },
    {
      "name": "Mohammed Abu Al-Shamat",
      "position": "DEF",
      "nationality": "KSA"
    },
    {
      "name": "Yasser Al-Shahrani",
      "position": "DEF",
      "nationality": "KSA"
    },
    {
      "name": "Jehad Thikri",
      "position": "DEF",
      "nationality": "KSA"
    },
    {
      "name": "Tijjani Reijnders",
      "position": "MED",
      "nationality": "NED"
    },
    {
      "name": "Julian Weigl",
      "position": "MED",
      "nationality": "GER"
    },
    {
      "name": "Christopher Bonsu Baah",
      "position": "MED",
      "nationality": "GHA"
    },
    {
      "name": "Musab Al-Juwayr",
      "position": "MED",
      "nationality": "KSA"
    },
    {
      "name": "Suleman Sani",
      "position": "MED",
      "nationality": "NGA"
    },
    {
      "name": "Turki Al-Ammar",
      "position": "MED",
      "nationality": "KSA"
    },
    {
      "name": "Mateo Retegui",
      "position": "AV",
      "nationality": "ITA"
    },
    {
      "name": "Julián Quiñones",
      "position": "AV",
      "nationality": "MEX"
    },
    {
      "name": "Mohammed Al-Qahtani",
      "position": "AV",
      "nationality": "KSA"
    },
    {
      "name": "Abdullah Al-Salem",
      "position": "AV",
      "nationality": "KSA"
    },
    {
      "name": "Haitham Asiri",
      "position": "AV",
      "nationality": "KSA"
    },
    {
      "name": "Guga",
      "position": "AV",
      "nationality": "BRA"
    }
  ]
},
{
  "id": 369,
  "name": "Al-Taawoun",
  "country": "KSA",
  "stadium": "King Abdullah Sport City Stadium",
  "city": "Buraidah",
  "rating": 67,
  "capacity": 25000,
  "founded": 1956,
  "badge": "/assets/badges/club_369.png",
  "primaryColor": "#F4D21F",
  "secondaryColor": "#293131",
  "stadiumImage": "/assets/stadiums/al-taawoun.jpg",
  "players": [
    {
      "name": "Maílson",
      "position": "GR",
      "nationality": "BRA"
    },
    {
      "name": "Abdullah Al-Jadani",
      "position": "GR",
      "nationality": "KSA"
    },
    {
      "name": "Zineddine Belaïd",
      "position": "DEF",
      "nationality": "ALG"
    },
    {
      "name": "Awn Al-Saluli",
      "position": "DEF",
      "nationality": "KSA"
    },
    {
      "name": "Bassam Al-Hurayji",
      "position": "DEF",
      "nationality": "KSA"
    },
    {
      "name": "Muteb Al-Mufarrij",
      "position": "DEF",
      "nationality": "KSA"
    },
    {
      "name": "Abdulrahman Hindi",
      "position": "DEF",
      "nationality": "KSA"
    },
    {
      "name": "Nasser Al-Haleel",
      "position": "DEF",
      "nationality": "KSA"
    },
    {
      "name": "Oscar",
      "position": "MED",
      "nationality": "LBR"
    },
    {
      "name": "Aschraf El Mahdioui",
      "position": "MED",
      "nationality": "MAR"
    },
    {
      "name": "Marin Petkov",
      "position": "MED",
      "nationality": "BUL"
    },
    {
      "name": "Parfait Guiagon",
      "position": "MED",
      "nationality": "CIV"
    },
    {
      "name": "Mohammed Al-Kuwaykibi",
      "position": "MED",
      "nationality": "KSA"
    },
    {
      "name": "Rakan Al-Tulayhi",
      "position": "MED",
      "nationality": "KSA"
    },
    {
      "name": "Abderrazak Hamdallah",
      "position": "AV",
      "nationality": "MAR"
    },
    {
      "name": "Nedim Bajrami",
      "position": "AV",
      "nationality": "ALB"
    },
    {
      "name": "Younes El Bahraoui",
      "position": "AV",
      "nationality": "MAR"
    },
    {
      "name": "Mohammed Al-Aqel",
      "position": "AV",
      "nationality": "KSA"
    },
    {
      "name": "Saif Rajab",
      "position": "AV",
      "nationality": "KSA"
    },
    {
      "name": "Bassem Al-Oraini",
      "position": "AV",
      "nationality": "KSA"
    }
  ]
}
,
{
  "id": 370,
  "name": "Club Deportivo Recoleta",
  "country": "PAR",
  "stadium": "Roque F. Battilana",
  "city": "Asunción",
  "rating": 53,
  "capacity": 6000,
  "founded": 1912,
  "badge": "/assets/badges/club_370.png",
  "primaryColor": "#FFF600",
  "secondaryColor": "#080808",
  "stadiumImage": "/assets/stadiums/deportivo-recoleta.jpg",
  "players": [
    {
      "name": "Nelson Ferreira",
      "position": "GR",
      "nationality": "PAR"
    },
    {
      "name": "Oscar Toledo",
      "position": "GR",
      "nationality": "PAR"
    },
    {
      "name": "Dairon Mosquera",
      "position": "DEF",
      "nationality": "COL"
    },
    {
      "name": "Lucas Monzón",
      "position": "DEF",
      "nationality": "ARG"
    },
    {
      "name": "Nicolás Marotta",
      "position": "DEF",
      "nationality": "ARG"
    },
    {
      "name": "Luis Cardozo",
      "position": "DEF",
      "nationality": "PAR"
    },
    {
      "name": "Iván Piris",
      "position": "DEF",
      "nationality": "PAR"
    },
    {
      "name": "Julio Domínguez",
      "position": "DEF",
      "nationality": "PAR"
    },
    {
      "name": "Alejandro Silva",
      "position": "MED",
      "nationality": "URU"
    },
    {
      "name": "Juan Franco",
      "position": "MED",
      "nationality": "PAR"
    },
    {
      "name": "Marcelo Cañete",
      "position": "MED",
      "nationality": "ARG"
    },
    {
      "name": "José Espínola",
      "position": "MED",
      "nationality": "PAR"
    },
    {
      "name": "Ronal Domínguez",
      "position": "MED",
      "nationality": "PAR"
    },
    {
      "name": "Fernando Galeano",
      "position": "MED",
      "nationality": "PAR"
    },
    {
      "name": "Paul Charpentier",
      "position": "AV",
      "nationality": "ARG"
    },
    {
      "name": "Wilfrido Báez",
      "position": "AV",
      "nationality": "PAR"
    },
    {
      "name": "Aldo González",
      "position": "AV",
      "nationality": "PAR"
    },
    {
      "name": "Richart Ortiz",
      "position": "AV",
      "nationality": "PAR"
    },
    {
      "name": "Kevin Parzajuk",
      "position": "AV",
      "nationality": "PAR"
    },
    {
      "name": "Briahan Ferreira",
      "position": "AV",
      "nationality": "PAR"
    }
  ]
},
{
  "id": 371,
  "name": "Club Cerro Porteño",
  "country": "PAR",
  "stadium": "General Pablo Rojas",
  "city": "Asunción",
  "rating": 76,
  "capacity": 44000,
  "founded": 1912,
  "badge": "/assets/badges/club_371.png",
  "primaryColor": "#204162",
  "secondaryColor": "#FFFFFF",
  "stadiumImage": "/assets/stadiums/cerro-porteno.jpg",
  "players": [
    {
      "name": "Manuel Roffo",
      "position": "GR",
      "nationality": "ARG"
    },
    {
      "name": "Gatito Fernández",
      "position": "GR",
      "nationality": "PAR"
    },
    {
      "name": "Gustavo Velázquez",
      "position": "DEF",
      "nationality": "PAR"
    },
    {
      "name": "Fabricio Domínguez",
      "position": "DEF",
      "nationality": "URU"
    },
    {
      "name": "Lucas Merolla",
      "position": "DEF",
      "nationality": "ARG"
    },
    {
      "name": "Blás Riveros",
      "position": "DEF",
      "nationality": "PAR"
    },
    {
      "name": "Abel Luciatti",
      "position": "DEF",
      "nationality": "ARG"
    },
    {
      "name": "Guillermo Benítez",
      "position": "DEF",
      "nationality": "ARG"
    },
    {
      "name": "Agustín Almendra",
      "position": "MED",
      "nationality": "ARG"
    },
    {
      "name": "Jorge Morel",
      "position": "MED",
      "nationality": "PAR"
    },
    {
      "name": "Gastón Giménez",
      "position": "MED",
      "nationality": "PAR"
    },
    {
      "name": "Robert Piris Da Motta",
      "position": "MED",
      "nationality": "PAR"
    },
    {
      "name": "Ariel Gamarra",
      "position": "MED",
      "nationality": "PAR"
    },
    {
      "name": "Cristhian Paredes",
      "position": "MED",
      "nationality": "PAR"
    },
    {
      "name": "Pablo Vegetti",
      "position": "AV",
      "nationality": "ARG"
    },
    {
      "name": "Jonatan Torres",
      "position": "AV",
      "nationality": "ARG"
    },
    {
      "name": "Cecilio Domínguez",
      "position": "AV",
      "nationality": "PAR"
    },
    {
      "name": "Ignacio Aliseda",
      "position": "AV",
      "nationality": "ARG"
    },
    {
      "name": "Juan Iturbe",
      "position": "AV",
      "nationality": "PAR"
    },
    {
      "name": "Sergio Araujo",
      "position": "AV",
      "nationality": "ARG"
    }
  ]
},
{
  "id": 372,
  "name": "Club Olimpia",
  "country": "PAR",
  "stadium": "Manuel Ferreira",
  "city": "Asunción",
  "rating": 75,
  "capacity": 25820,
  "founded": 1902,
  "badge": "/assets/badges/club_372.png",
  "primaryColor": "#FFFFFF",
  "secondaryColor": "#111111",
  "stadiumImage": "/assets/stadiums/olimpia.jpg",
  "players": [
    {
      "name": "Gastón Olveira",
      "position": "GR",
      "nationality": "PAR"
    },
    {
      "name": "Lucas Verza",
      "position": "GR",
      "nationality": "PAR"
    },
    {
      "name": "Mateo Gamarra",
      "position": "DEF",
      "nationality": "PAR"
    },
    {
      "name": "Aníbal Chalá",
      "position": "DEF",
      "nationality": "ECU"
    },
    {
      "name": "Gustavo Vargas",
      "position": "DEF",
      "nationality": "PAR"
    },
    {
      "name": "Bryan Bentaberry",
      "position": "DEF",
      "nationality": "URU"
    },
    {
      "name": "Raúl Cáceres",
      "position": "DEF",
      "nationality": "PAR"
    },
    {
      "name": "Juan Ángel Vera",
      "position": "DEF",
      "nationality": "PAR"
    },
    {
      "name": "Richard Sánchez",
      "position": "MED",
      "nationality": "PAR"
    },
    {
      "name": "Richard Ortiz",
      "position": "MED",
      "nationality": "PAR"
    },
    {
      "name": "Javier Domínguez",
      "position": "MED",
      "nationality": "PAR"
    },
    {
      "name": "Juan Fernando Alfaro",
      "position": "MED",
      "nationality": "ARG"
    },
    {
      "name": "Fernando Cardozo",
      "position": "MED",
      "nationality": "PAR"
    },
    {
      "name": "Alex Franco",
      "position": "MED",
      "nationality": "PAR"
    },
    {
      "name": "Gabriel Ávalos",
      "position": "AV",
      "nationality": "PAR"
    },
    {
      "name": "Sebastián Ferreira",
      "position": "AV",
      "nationality": "PAR"
    },
    {
      "name": "Rodney Redes",
      "position": "AV",
      "nationality": "PAR"
    },
    {
      "name": "Iván Leguizamón",
      "position": "AV",
      "nationality": "PAR"
    },
    {
      "name": "Braian Romero",
      "position": "AV",
      "nationality": "ARG"
    },
    {
      "name": "Derlis Gonzalez",
      "position": "AV",
      "nationality": "PAR"
    }
  ]
},
{
  "id": 373,
  "name": "Club Libertad",
  "country": "PAR",
  "stadium": "La Huerta",
  "city": "Asunción",
  "rating": 73,
  "capacity": 9000,
  "founded": 1905,
  "badge": "/assets/badges/club_373.png",
  "primaryColor": "#111111",
  "secondaryColor": "#FFFFFF",
  "stadiumImage": "/assets/stadiums/libertad.jpg",
  "players": [
    {
      "name": "Rodrigo Morínigo",
      "position": "GR",
      "nationality": "PAR"
    },
    {
      "name": "Ángel González",
      "position": "GR",
      "nationality": "PAR"
    },
    {
      "name": "Alan Benítez",
      "position": "DEF",
      "nationality": "PAR"
    },
    {
      "name": "Nicolás Freire",
      "position": "DEF",
      "nationality": "ARG"
    },
    {
      "name": "Robert Rojas",
      "position": "DEF",
      "nationality": "PAR"
    },
    {
      "name": "Matías Espinoza",
      "position": "DEF",
      "nationality": "PAR"
    },
    {
      "name": "Néstor Giménez",
      "position": "DEF",
      "nationality": "PAR"
    },
    {
      "name": "Gilberto Flores",
      "position": "DEF",
      "nationality": "PAR"
    },
    {
      "name": "Álvaro Campuzano",
      "position": "MED",
      "nationality": "PAR"
    },
    {
      "name": "Agustín Manzur",
      "position": "MED",
      "nationality": "PLE"
    },
    {
      "name": "Lucas Sanabria",
      "position": "MED",
      "nationality": "PAR"
    },
    {
      "name": "Hernesto Caballero",
      "position": "MED",
      "nationality": "PAR"
    },
    {
      "name": "Christian Martínez",
      "position": "MED",
      "nationality": "PAR"
    },
    {
      "name": "Amín Molinas",
      "position": "MED",
      "nationality": "PAR"
    },
    {
      "name": "Matías Rojas",
      "position": "AV",
      "nationality": "PAR"
    },
    {
      "name": "Lorenzo Melgarejo",
      "position": "AV",
      "nationality": "PAR"
    },
    {
      "name": "Federico Carrizo",
      "position": "AV",
      "nationality": "ARG"
    },
    {
      "name": "Hugo Fernández",
      "position": "AV",
      "nationality": "PAR"
    },
    {
      "name": "Iván Franco",
      "position": "AV",
      "nationality": "PAR"
    },
    {
      "name": "Marcelo Fernández",
      "position": "AV",
      "nationality": "PAR"
    }
  ]
}
,
{
  "id": 374,
  "name": "FC Nouadhibou",
  "country": "MTN",
  "stadium": "Stade Municipal Nouadhibou",
  "city": "Nouadhibou",
  "rating": 61,
  "capacity": 1000,
  "founded": 1999,
  "badge": "/assets/badges/club_374.png",
  "primaryColor": "#F68300",
  "secondaryColor": "#0031A4",
  "stadiumImage": "/assets/stadiums/fc-nouadhibou.jpg",
  "players": [
    {
      "name": "Babacar Diop",
      "position": "GR",
      "nationality": "MTN"
    },
    {
      "name": "Abiboulaye Hainikoye",
      "position": "GR",
      "nationality": "NIG"
    },
    {
      "name": "Yassin El Welly",
      "position": "DEF",
      "nationality": "MTN"
    },
    {
      "name": "Salia Sacko",
      "position": "DEF",
      "nationality": "MLI"
    },
    {
      "name": "Demini Saleck",
      "position": "DEF",
      "nationality": "MTN"
    },
    {
      "name": "Sid Ahmed Rachid",
      "position": "DEF",
      "nationality": "MTN"
    },
    {
      "name": "Mohamed El Abd Sidi Ahmed",
      "position": "DEF",
      "nationality": "MTN"
    },
    {
      "name": "Yeslem Sedoum",
      "position": "DEF",
      "nationality": "MTN"
    },
    {
      "name": "Abdallahi Mahmoud",
      "position": "MED",
      "nationality": "MTN"
    },
    {
      "name": "Amadou Soumaré",
      "position": "MED",
      "nationality": "MLI"
    },
    {
      "name": "Bessam Ahmed",
      "position": "MED",
      "nationality": "MTN"
    },
    {
      "name": "Mohamed Lemine Hawbott",
      "position": "MED",
      "nationality": "MTN"
    },
    {
      "name": "Mohamed Saïd",
      "position": "MED",
      "nationality": "MTN"
    },
    {
      "name": "Pape Malick Ndoye",
      "position": "MED",
      "nationality": "SEN"
    },
    {
      "name": "Kartier Dembélé",
      "position": "AV",
      "nationality": "MLI"
    },
    {
      "name": "Ousmane Faye",
      "position": "AV",
      "nationality": "SEN"
    },
    {
      "name": "Cheikh Hattab",
      "position": "AV",
      "nationality": "MTN"
    },
    {
      "name": "Moulaye Idriss",
      "position": "AV",
      "nationality": "MTN"
    },
    {
      "name": "Ahmed El Moctar",
      "position": "AV",
      "nationality": "MTN"
    },
    {
      "name": "Aboubacar Conté",
      "position": "AV",
      "nationality": "GUI"
    }
  ]
},
{
  "id": 375,
  "name": "Association Sportive Réal de Bamako",
  "country": "MLI",
  "stadium": "Stade Modibo Keïta",
  "city": "Bamako",
  "rating": 64,
  "capacity": 25000,
  "founded": 1960,
  "badge": "/assets/badges/club_375.png",
  "primaryColor": "#000000",
  "secondaryColor": "#FFFFFF",
  "stadiumImage": "/assets/stadiums/real-bamako.jpg",
  "players": [
    {
      "name": "Youssouf Koïta",
      "position": "GR",
      "nationality": "MLI"
    },
    {
      "name": "Mamadou Diakité",
      "position": "GR",
      "nationality": "MLI"
    },
    {
      "name": "Daouda Koné",
      "position": "GR",
      "nationality": "MLI"
    },
    {
      "name": "Bourama Togola",
      "position": "GR",
      "nationality": "MLI"
    },
    {
      "name": "Émile Koné",
      "position": "DEF",
      "nationality": "MLI"
    },
    {
      "name": "Souleymane Coulibaly",
      "position": "DEF",
      "nationality": "MLI"
    },
    {
      "name": "Ismaël Bamba",
      "position": "DEF",
      "nationality": "MLI"
    },
    {
      "name": "Yaya Sangaré",
      "position": "DEF",
      "nationality": "MLI"
    },
    {
      "name": "Sambala Kanté",
      "position": "DEF",
      "nationality": "MLI"
    },
    {
      "name": "Adama Traoré",
      "position": "DEF",
      "nationality": "MLI"
    },
    {
      "name": "Mohamed Sanoko",
      "position": "MED",
      "nationality": "MLI"
    },
    {
      "name": "Oumar Maïga",
      "position": "MED",
      "nationality": "MLI"
    },
    {
      "name": "Sory Traoré",
      "position": "MED",
      "nationality": "MLI"
    },
    {
      "name": "Adama Keïta",
      "position": "MED",
      "nationality": "MLI"
    },
    {
      "name": "Donatien Tchami",
      "position": "MED",
      "nationality": "CMR"
    },
    {
      "name": "Boubacar Keïta",
      "position": "MED",
      "nationality": "MLI"
    },
    {
      "name": "Djibril Coulibaly",
      "position": "AV",
      "nationality": "MLI"
    },
    {
      "name": "Banou Cissé",
      "position": "AV",
      "nationality": "MLI"
    },
    {
      "name": "Nouhou Cissé",
      "position": "AV",
      "nationality": "MLI"
    },
    {
      "name": "Aboubacar Camara",
      "position": "AV",
      "nationality": "MLI"
    }
  ]
}
,
{
  "id": 376,
  "name": "Associação Black Bulls",
  "country": "MOZ",
  "stadium": "Lalgy Arena",
  "city": "Matola",
  "rating": 47,
  "capacity": 3000,
  "founded": 2017,
  "badge": "/assets/badges/club_376.png",
  "stadiumImage": "/assets/stadiums/lalgy-arena.jpg",
  "primaryColor": "#0839C5",
  "secondaryColor": "#FFFFFF",
  "players": [
    {
      "name": "José Guirrugo",
      "position": "GR",
      "nationality": "MOZ"
    },
    {
      "name": "Teixeira Nhanombe",
      "position": "GR",
      "nationality": "MOZ"
    },
    {
      "name": "Mouctar Ndiaye",
      "position": "DEF",
      "nationality": "SEN"
    },
    {
      "name": "Pascal Eze",
      "position": "DEF",
      "nationality": "NGA"
    },
    {
      "name": "Martinho",
      "position": "DEF",
      "nationality": "MOZ"
    },
    {
      "name": "Danilo Muzé",
      "position": "DEF",
      "nationality": "MOZ"
    },
    {
      "name": "Wisdom Mpinganjira",
      "position": "DEF",
      "nationality": "MWI"
    },
    {
      "name": "Momodou Jallow",
      "position": "DEF",
      "nationality": "GAM"
    },
    {
      "name": "Khadre Guèye",
      "position": "MED",
      "nationality": "SEN"
    },
    {
      "name": "Rume Akporoh",
      "position": "MED",
      "nationality": "NGA"
    },
    {
      "name": "Candinho",
      "position": "MED",
      "nationality": "MOZ"
    },
    {
      "name": "Stephen Seameh",
      "position": "MED",
      "nationality": "LBR"
    },
    {
      "name": "Júlio Júnior",
      "position": "MED",
      "nationality": "MOZ"
    },
    {
      "name": "Joel Catamo",
      "position": "MED",
      "nationality": "MOZ"
    },
    {
      "name": "Ibrahima Diop",
      "position": "AV",
      "nationality": "SEN"
    },
    {
      "name": "Mouhamed Mané",
      "position": "AV",
      "nationality": "SEN"
    },
    {
      "name": "Ejaita Ifoni",
      "position": "AV",
      "nationality": "NGA"
    },
    {
      "name": "Hammed",
      "position": "AV",
      "nationality": "NGA"
    },
    {
      "name": "Babatunde Bright",
      "position": "AV",
      "nationality": "NGA"
    },
    {
      "name": "Dénio Munhave",
      "position": "AV",
      "nationality": "MOZ"
    }
  ]
},
{
  "id": 377,
  "name": "Shan United",
  "country": "MYA",
  "stadium": "Yangon United Sports Complex",
  "city": "Yangon",
  "rating": 38,
  "capacity": 3500,
  "founded": 2015,
  "badge": "/assets/badges/club_377.png",
  "stadiumImage": "/assets/stadiums/shan-united.jpg",
  "primaryColor": "#E60000",
  "secondaryColor": "#FFFFFF",
  "players": [
    {
      "name": "Kyaw Zin Phyo",
      "position": "GR",
      "nationality": "MYA"
    },
    {
      "name": "Pyae Phyo Thu",
      "position": "GR",
      "nationality": "MYA"
    },
    {
      "name": "Rodrigue Nanitelamio",
      "position": "DEF",
      "nationality": "FRA"
    },
    {
      "name": "Stephen Owusu Banahene",
      "position": "DEF",
      "nationality": "GHA"
    },
    {
      "name": "Nanda Kyaw",
      "position": "DEF",
      "nationality": "MYA"
    },
    {
      "name": "Hein Thiha Zaw",
      "position": "DEF",
      "nationality": "MYA"
    },
    {
      "name": "Aung Wunna Soe",
      "position": "DEF",
      "nationality": "MYA"
    },
    {
      "name": "Everett Boateng",
      "position": "DEF",
      "nationality": "GHA"
    },
    {
      "name": "Mark Sekyi",
      "position": "MED",
      "nationality": "GHA"
    },
    {
      "name": "Kyaw Min Oo",
      "position": "MED",
      "nationality": "MYA"
    },
    {
      "name": "Hlaing Bo Bo",
      "position": "MED",
      "nationality": "MYA"
    },
    {
      "name": "Lwin Moe Aung",
      "position": "MED",
      "nationality": "MYA"
    },
    {
      "name": "Myo Ko Tun",
      "position": "MED",
      "nationality": "MYA"
    },
    {
      "name": "Peter Aung Wai Htoo",
      "position": "MED",
      "nationality": "MYA"
    },
    {
      "name": "Edson Júnior",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Damian Puentes",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Thu Rein Tun",
      "position": "AV",
      "nationality": "MYA"
    },
    {
      "name": "Aung Kyaw Naing",
      "position": "AV",
      "nationality": "MYA"
    },
    {
      "name": "Sa Aung Pyae Ko",
      "position": "AV",
      "nationality": "MYA"
    },
    {
      "name": "Thet Wai Moe",
      "position": "AV",
      "nationality": "MYA"
    }
  ]
},
{
  "id": 378,
  "name": "Yangon United",
  "country": "MYA",
  "stadium": "Yangon United Sports Complex",
  "city": "Yangon",
  "rating": 39,
  "capacity": 3500,
  "founded": 2009,
  "badge": "/assets/badges/club_378.png",
  "stadiumImage": "/assets/stadiums/yangon-united.jpg",
  "primaryColor": "#20CDCD",
  "secondaryColor": "#002062",
  "players": [
    {
      "name": "San Sat Naing",
      "position": "GR",
      "nationality": "MYA"
    },
    {
      "name": "Zin Nyi Nyi Aung",
      "position": "GR",
      "nationality": "MYA"
    },
    {
      "name": "Thiago Tomais",
      "position": "DEF",
      "nationality": "BRA"
    },
    {
      "name": "David Htan",
      "position": "DEF",
      "nationality": "MYA"
    },
    {
      "name": "Hein Zeyar Lin",
      "position": "DEF",
      "nationality": "MYA"
    },
    {
      "name": "Hein Phyo Win",
      "position": "DEF",
      "nationality": "MYA"
    },
    {
      "name": "Lat Wai Bhone",
      "position": "DEF",
      "nationality": "MYA"
    },
    {
      "name": "Kaung Htet Paing",
      "position": "DEF",
      "nationality": "MYA"
    },
    {
      "name": "Mg Mg Lwin",
      "position": "MED",
      "nationality": "MYA"
    },
    {
      "name": "João Bahia",
      "position": "MED",
      "nationality": "BRA"
    },
    {
      "name": "Theo Nimely",
      "position": "MED",
      "nationality": "LBR"
    },
    {
      "name": "Aung Myo Khant",
      "position": "MED",
      "nationality": "MYA"
    },
    {
      "name": "Ar Kar Kyaw",
      "position": "MED",
      "nationality": "MYA"
    },
    {
      "name": "Zaw Win Thein",
      "position": "MED",
      "nationality": "MYA"
    },
    {
      "name": "Albert Korvah",
      "position": "AV",
      "nationality": "LBR"
    },
    {
      "name": "Than Paing",
      "position": "AV",
      "nationality": "MYA"
    },
    {
      "name": "Moustapha Djidjiwa",
      "position": "AV",
      "nationality": "CMR"
    },
    {
      "name": "Guy Michel",
      "position": "AV",
      "nationality": "CMR"
    },
    {
      "name": "Oakkar Naing",
      "position": "AV",
      "nationality": "MYA"
    },
    {
      "name": "Kaung Si Thu",
      "position": "AV",
      "nationality": "MYA"
    }
  ]
},
{
  "id": 379,
  "name": "R.C. Celta de Vigo",
  "country": "ESP",
  "stadium": "Abanca-Balaídos",
  "city": "Vigo",
  "rating": 78,
  "capacity": 24870,
  "founded": 1923,
  "badge": "/assets/badges/club_379.png",
  "stadiumImage": "/assets/stadiums/celta-de-vigo.jpg",
  "primaryColor": "#8BD5F6",
  "secondaryColor": "#FFFFFF",
  "players": [
    {
      "name": "Ionuţ Radu",
      "position": "GR",
      "nationality": "ROU"
    },
    {
      "name": "Altay Bayındır",
      "position": "GR",
      "nationality": "TUR"
    },
    {
      "name": "Carl Starfelt",
      "position": "DEF",
      "nationality": "SWE"
    },
    {
      "name": "Marcos Alonso",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Javi Rueda",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Javi Rodríguez",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Sergio Carreira",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Javi Galán",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Ilaix Moriba",
      "position": "MED",
      "nationality": "GUI"
    },
    {
      "name": "Aleix Febas",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Miguel Román",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Hugo Álvarez",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Couhaib Driouech",
      "position": "MED",
      "nationality": "NED"
    },
    {
      "name": "Williot Swedberg",
      "position": "MED",
      "nationality": "SWE"
    },
    {
      "name": "Borja Iglesias",
      "position": "AV",
      "nationality": "ESP"
    },
    {
      "name": "Ferran Jutglà",
      "position": "AV",
      "nationality": "ESP"
    },
    {
      "name": "Iago Aspas",
      "position": "AV",
      "nationality": "ESP"
    },
    {
      "name": "Jones El-Abdellaoui",
      "position": "AV",
      "nationality": "MAR"
    },
    {
      "name": "Pablo Durán",
      "position": "AV",
      "nationality": "ESP"
    },
    {
      "name": "Hugo González",
      "position": "AV",
      "nationality": "ESP"
    }
  ]
},
{
  "id": 380,
  "name": "Real Betis Balompié",
  "country": "ESP",
  "stadium": "Estadio La Cartuja",
  "city": "Sevilla",
  "rating": 80,
  "capacity": 70000,
  "founded": 1907,
  "badge": "/assets/badges/club_380.png",
  "stadiumImage": "/assets/stadiums/real-betis.jpg",
  "primaryColor": "#00944A",
  "secondaryColor": "#FFFFFF",
  "players": [
    {
      "name": "Álvaro Valles",
      "position": "GR",
      "nationality": "ESP"
    },
    {
      "name": "Diego Conde",
      "position": "GR",
      "nationality": "ESP"
    },
    {
      "name": "Fran García",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Natan",
      "position": "DEF",
      "nationality": "BRA"
    },
    {
      "name": "Diego Llorente",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Marc Bartra",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Héctor Bellerín",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Valentín Gómez",
      "position": "DEF",
      "nationality": "ARG"
    },
    {
      "name": "Isco",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Pablo Fornals",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Giovani Lo Celso",
      "position": "MED",
      "nationality": "ARG"
    },
    {
      "name": "Dani Ceballos",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Marc Roca",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Álvaro Fidalgo",
      "position": "MED",
      "nationality": "MEX"
    },
    {
      "name": "Ez Abde",
      "position": "AV",
      "nationality": "MAR"
    },
    {
      "name": "Antony",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Cucho Hernández",
      "position": "AV",
      "nationality": "COL"
    },
    {
      "name": "Aitor Ruibal",
      "position": "AV",
      "nationality": "ESP"
    },
    {
      "name": "Troy Parrott",
      "position": "AV",
      "nationality": "IRL"
    },
    {
      "name": "Rodrigo Riquelme",
      "position": "AV",
      "nationality": "ESP"
    }
  ]
},
{
  "id": 381,
  "name": "Getafe C.F.",
  "country": "ESP",
  "stadium": "Coliseum",
  "city": "Getafe",
  "rating": 75,
  "capacity": 16500,
  "founded": 1983,
  "badge": "/assets/badges/club_381.png",
  "stadiumImage": "/assets/stadiums/getafe.jpg",
  "primaryColor": "#314AA4",
  "secondaryColor": "#FFFFFF",
  "players": [
    {
      "name": "David Soria",
      "position": "GR",
      "nationality": "ESP"
    },
    {
      "name": "Jiří Letáček",
      "position": "GR",
      "nationality": "CZE"
    },
    {
      "name": "Dani Carvajal",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Zaid Romero",
      "position": "DEF",
      "nationality": "ARG"
    },
    {
      "name": "Johan Mojica",
      "position": "DEF",
      "nationality": "COL"
    },
    {
      "name": "Djéné Dakonam",
      "position": "DEF",
      "nationality": "TOG"
    },
    {
      "name": "Kiko Femenía",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Andrés García",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Ramón Terrats",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Orel Mangala",
      "position": "MED",
      "nationality": "BEL"
    },
    {
      "name": "Mario Martín",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Nemanja Gudelj",
      "position": "MED",
      "nationality": "SRB"
    },
    {
      "name": "Francho Serrano",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Omar Abou Taleb",
      "position": "MED",
      "nationality": "EGY"
    },
    {
      "name": "Martín Satriano",
      "position": "AV",
      "nationality": "URU"
    },
    {
      "name": "Enes Ünal",
      "position": "AV",
      "nationality": "TUR"
    },
    {
      "name": "Borja Mayoral",
      "position": "AV",
      "nationality": "ESP"
    },
    {
      "name": "Christantus Uche",
      "position": "AV",
      "nationality": "NGA"
    },
    {
      "name": "Iván Azón",
      "position": "AV",
      "nationality": "ESP"
    },
    {
      "name": "Juanmi",
      "position": "AV",
      "nationality": "ESP"
    }
  ]
},
{
  "id": 382,
  "name": "Villarreal C.F.",
  "country": "ESP",
  "stadium": "Estadio de La Cerámica",
  "city": "Villarreal",
  "rating": 82,
  "capacity": 23000,
  "founded": 1923,
  "badge": "/assets/badges/club_382.png",
  "stadiumImage": "/assets/stadiums/villarreal.jpg",
  "primaryColor": "#FFE600",
  "secondaryColor": "#293952",
  "players": [
    {
      "name": "Péter Gulácsi",
      "position": "GR",
      "nationality": "HUN"
    },
    {
      "name": "Luiz Júnior",
      "position": "GR",
      "nationality": "BRA"
    },
    {
      "name": "Renato Veiga",
      "position": "DEF",
      "nationality": "POR"
    },
    {
      "name": "Santiago Mouriño",
      "position": "DEF",
      "nationality": "URU"
    },
    {
      "name": "Juan Foyth",
      "position": "DEF",
      "nationality": "ARG"
    },
    {
      "name": "Carlos Romero",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Sergi Cardona",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Pau Navarro",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Pape Guèye",
      "position": "MED",
      "nationality": "SEN"
    },
    {
      "name": "Santi Comesaña",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Nathan-Dylan Saliba",
      "position": "MED",
      "nationality": "CAN"
    },
    {
      "name": "Alassane Diatta",
      "position": "MED",
      "nationality": "SEN"
    },
    {
      "name": "Carlos Macià",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Tajon Buchanan",
      "position": "MED",
      "nationality": "CAN"
    },
    {
      "name": "Alberto Moleiro",
      "position": "AV",
      "nationality": "ESP"
    },
    {
      "name": "Gerard Moreno",
      "position": "AV",
      "nationality": "ESP"
    },
    {
      "name": "Georges Mikautadze",
      "position": "AV",
      "nationality": "GEO"
    },
    {
      "name": "Ayoze Pérez",
      "position": "AV",
      "nationality": "ESP"
    },
    {
      "name": "Nicolas Pépé",
      "position": "AV",
      "nationality": "CIV"
    },
    {
      "name": "Ilias Akhomach",
      "position": "AV",
      "nationality": "MAR"
    }
  ]
},
{
  "id": 383,
  "name": "Real Sociedad de Fútbol",
  "country": "ESP",
  "stadium": "Reale Arena",
  "city": "San Sebastián",
  "rating": 80,
  "capacity": 39500,
  "founded": 1909,
  "badge": "/assets/badges/club_383.png",
  "stadiumImage": "/assets/stadiums/real-sociedad.jpg",
  "primaryColor": "#FFFFFF",
  "secondaryColor": "#00319C",
  "players": [
    {
      "name": "Álex Remiro",
      "position": "GR",
      "nationality": "ESP"
    },
    {
      "name": "Unai Marrero",
      "position": "GR",
      "nationality": "ESP"
    },
    {
      "name": "Sergio Gómez",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Jon Martín",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Jon Aramburu",
      "position": "DEF",
      "nationality": "VEN"
    },
    {
      "name": "Igor Zubeldia",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Mamadou Sarr",
      "position": "DEF",
      "nationality": "SEN"
    },
    {
      "name": "Héctor Fort",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Carlos Soler",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Luka Sučić",
      "position": "MED",
      "nationality": "CRO"
    },
    {
      "name": "Yangel Herrera",
      "position": "MED",
      "nationality": "VEN"
    },
    {
      "name": "Jon Gorrotxategi",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Beñat Turrientes",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Pablo Marín",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Mikel Oyarzábal",
      "position": "AV",
      "nationality": "ESP"
    },
    {
      "name": "Gonçalo Guedes",
      "position": "AV",
      "nationality": "POR"
    },
    {
      "name": "Takefusa Kubo",
      "position": "AV",
      "nationality": "JPN"
    },
    {
      "name": "Ander Barrenetxea",
      "position": "AV",
      "nationality": "ESP"
    },
    {
      "name": "Orri Óskarsson",
      "position": "AV",
      "nationality": "ISL"
    },
    {
      "name": "Job Ochieng",
      "position": "AV",
      "nationality": "KEN"
    }
  ]
},
{
  "id": 384,
  "name": "SC East Bengal",
  "country": "IND",
  "stadium": "Salt Lake Stadium",
  "city": "Kolkata",
  "rating": 45,
  "capacity": 85000,
  "founded": 1920,
  "badge": "/assets/badges/club_384.png",
  "stadiumImage": "/assets/stadiums/sc-east-bengal.jpg",
  "primaryColor": "#E60000",
  "secondaryColor": "#FFD500",
  "players": [
    {
      "name": "Prabhsukhan Singh Gill",
      "position": "GR",
      "nationality": "IND"
    },
    {
      "name": "Phurba Lachenpa",
      "position": "GR",
      "nationality": "IND"
    },
    {
      "name": "Diego Živulić",
      "position": "DEF",
      "nationality": "CRO"
    },
    {
      "name": "Nacho Monsalve",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Anwar Ali",
      "position": "DEF",
      "nationality": "IND"
    },
    {
      "name": "Jay Gupta",
      "position": "DEF",
      "nationality": "IND"
    },
    {
      "name": "Lalchungnunga",
      "position": "DEF",
      "nationality": "IND"
    },
    {
      "name": "Boris Singh",
      "position": "DEF",
      "nationality": "IND"
    },
    {
      "name": "Dani Ramírez",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Mohammed Rashid",
      "position": "MED",
      "nationality": "PLE"
    },
    {
      "name": "Chris Ikonomidis",
      "position": "MED",
      "nationality": "AUS"
    },
    {
      "name": "Mahesh Singh",
      "position": "MED",
      "nationality": "IND"
    },
    {
      "name": "Jeakson Singh",
      "position": "MED",
      "nationality": "IND"
    },
    {
      "name": "Danish Farooq",
      "position": "MED",
      "nationality": "IND"
    },
    {
      "name": "Nsungusi Effiong",
      "position": "AV",
      "nationality": "NGA"
    },
    {
      "name": "Aké Loba",
      "position": "AV",
      "nationality": "CIV"
    },
    {
      "name": "Łukasz Zwoliński",
      "position": "AV",
      "nationality": "POL"
    },
    {
      "name": "Bipin Singh",
      "position": "AV",
      "nationality": "IND"
    },
    {
      "name": "Edmund Lalrindika",
      "position": "AV",
      "nationality": "IND"
    },
    {
      "name": "David Lalhlansanga",
      "position": "AV",
      "nationality": "IND"
    }
  ]
},
{
  "id": 385,
  "name": "FC Goa",
  "country": "IND",
  "stadium": "Fatorda Stadium",
  "city": "Margao",
  "rating": 37,
  "capacity": 19400,
  "founded": 2014,
  "badge": "/assets/badges/club_385.png",
  "stadiumImage": "/assets/stadiums/fc-goa.jpg",
  "primaryColor": "#FF6200",
  "secondaryColor": "#FFFFFF",
  "players": [
    {
      "name": "Lara Sharma",
      "position": "GR",
      "nationality": "IND"
    },
    {
      "name": "Bob Jackson",
      "position": "GR",
      "nationality": "IND"
    },
    {
      "name": "Álex Zalaya",
      "position": "DEF",
      "nationality": "ESP"
    },
    {
      "name": "Sandesh Jhingan",
      "position": "DEF",
      "nationality": "IND"
    },
    {
      "name": "Jerry Lalrinzuala",
      "position": "DEF",
      "nationality": "IND"
    },
    {
      "name": "Seriton Fernandes",
      "position": "DEF",
      "nationality": "IND"
    },
    {
      "name": "Nim Dorjee Tamang",
      "position": "DEF",
      "nationality": "IND"
    },
    {
      "name": "Aakash Sangwan",
      "position": "DEF",
      "nationality": "IND"
    },
    {
      "name": "Álex Vallejo",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Franchu",
      "position": "MED",
      "nationality": "ARG"
    },
    {
      "name": "Tomba Singh",
      "position": "MED",
      "nationality": "IND"
    },
    {
      "name": "Harsh Patre",
      "position": "MED",
      "nationality": "IND"
    },
    {
      "name": "Prachit Gaonkar",
      "position": "MED",
      "nationality": "IND"
    },
    {
      "name": "Mervin Fernandes",
      "position": "MED",
      "nationality": "IND"
    },
    {
      "name": "Chiki",
      "position": "AV",
      "nationality": "ESP"
    },
    {
      "name": "Jorge Ortiz",
      "position": "AV",
      "nationality": "ESP"
    },
    {
      "name": "Udanta Singh",
      "position": "AV",
      "nationality": "IND"
    },
    {
      "name": "Isak Vanlalruatfela",
      "position": "AV",
      "nationality": "IND"
    },
    {
      "name": "Ishan Pandita",
      "position": "AV",
      "nationality": "IND"
    },
    {
      "name": "Muhammed Nemil",
      "position": "AV",
      "nationality": "IND"
    }
  ]
},
{
  "id": 386,
  "name": "Al-Quwa Al-Jawiya",
  "country": "IRQ",
  "stadium": "Al-Sha'ab Stadium",
  "city": "Baghdad",
  "rating": 54,
  "capacity": 45000,
  "founded": 1931,
  "badge": "/assets/badges/club_386.png",
  "stadiumImage": "/assets/stadiums/al-quwa-al-jawiya.jpg",
  "primaryColor": "#1052B4",
  "secondaryColor": "#FFFFFF",
  "players": [
    {
      "name": "Mohammed Saleh",
      "position": "GR",
      "nationality": "IRQ"
    },
    {
      "name": "Mohammed Raheem",
      "position": "GR",
      "nationality": "IRQ"
    },
    {
      "name": "Mohanad Jeahze",
      "position": "DEF",
      "nationality": "IRQ"
    },
    {
      "name": "Saed Al-Rosan",
      "position": "DEF",
      "nationality": "JOR"
    },
    {
      "name": "Muslim Mousa",
      "position": "DEF",
      "nationality": "IRQ"
    },
    {
      "name": "Ruslan Hanoon",
      "position": "DEF",
      "nationality": "IRQ"
    },
    {
      "name": "Achref Boudrama",
      "position": "DEF",
      "nationality": "ALG"
    },
    {
      "name": "Abbas Adel",
      "position": "DEF",
      "nationality": "IRQ"
    },
    {
      "name": "Moses Orkuma",
      "position": "MED",
      "nationality": "NGA"
    },
    {
      "name": "Tomás Andrade",
      "position": "MED",
      "nationality": "ARG"
    },
    {
      "name": "Saad Abdul Amir",
      "position": "MED",
      "nationality": "IRQ"
    },
    {
      "name": "Mohammed Sami",
      "position": "MED",
      "nationality": "IRQ"
    },
    {
      "name": "Abbas Fawzi",
      "position": "MED",
      "nationality": "IRQ"
    },
    {
      "name": "Al-Hareth Hatam",
      "position": "MED",
      "nationality": "IRQ"
    },
    {
      "name": "Haythem Jouini",
      "position": "AV",
      "nationality": "TUN"
    },
    {
      "name": "Anthony Okpotu",
      "position": "AV",
      "nationality": "NGA"
    },
    {
      "name": "Tuisila Kisinda",
      "position": "AV",
      "nationality": "COD"
    },
    {
      "name": "Murad Mohammed",
      "position": "AV",
      "nationality": "IRQ"
    },
    {
      "name": "Mohammed Jawad",
      "position": "AV",
      "nationality": "IRQ"
    },
    {
      "name": "Ali Akbar Taher",
      "position": "AV",
      "nationality": "IRQ"
    }
  ]
},
{
  "id": 387,
  "name": "Al-Shorta Sports Club",
  "country": "IRQ",
  "stadium": "Al-Sha'ab Stadium",
  "city": "Baghdad",
  "rating": 57,
  "capacity": 45000,
  "founded": 1932,
  "badge": "/assets/badges/club_387.png",
  "stadiumImage": "/assets/stadiums/al-shorta.jpg",
  "primaryColor": "#20AC7B",
  "secondaryColor": "#FFFF7B",
  "players": [
    {
      "name": "Jalal Hassan",
      "position": "GR",
      "nationality": "IRQ"
    },
    {
      "name": "Hasan Ahmed",
      "position": "GR",
      "nationality": "IRQ"
    },
    {
      "name": "Diego Hernández",
      "position": "DEF",
      "nationality": "COL"
    },
    {
      "name": "Abdoul Magid Moumouni",
      "position": "DEF",
      "nationality": "NIG"
    },
    {
      "name": "Maytham Jabbar",
      "position": "DEF",
      "nationality": "IRQ"
    },
    {
      "name": "Rubén Ramírez",
      "position": "DEF",
      "nationality": "VEN"
    },
    {
      "name": "Ahmed Yahya",
      "position": "DEF",
      "nationality": "IRQ"
    },
    {
      "name": "Adam Rasheed",
      "position": "DEF",
      "nationality": "IRQ"
    },
    {
      "name": "Hussein Ali",
      "position": "MED",
      "nationality": "IRQ"
    },
    {
      "name": "Bassam Shakir",
      "position": "MED",
      "nationality": "IRQ"
    },
    {
      "name": "Ali Mohsin",
      "position": "MED",
      "nationality": "IRQ"
    },
    {
      "name": "Ahmed Farhan",
      "position": "MED",
      "nationality": "IRQ"
    },
    {
      "name": "Cristian Barco",
      "position": "MED",
      "nationality": "ARG"
    },
    {
      "name": "Boaz Ngalamulume",
      "position": "MED",
      "nationality": "COD"
    },
    {
      "name": "Mohanad Ali",
      "position": "AV",
      "nationality": "IRQ"
    },
    {
      "name": "Leonel Ateba",
      "position": "AV",
      "nationality": "CMR"
    },
    {
      "name": "Ahmed Zero",
      "position": "AV",
      "nationality": "IRQ"
    },
    {
      "name": "Atheer Saleh",
      "position": "AV",
      "nationality": "IRQ"
    },
    {
      "name": "Kingsley Kuku",
      "position": "AV",
      "nationality": "NGA"
    },
    {
      "name": "Abdullah Basim",
      "position": "AV",
      "nationality": "IRQ"
    }
  ]
},
{
  "id": 388,
  "name": "Red Arrows FC",
  "country": "ZAM",
  "stadium": "Nkoloma Stadium",
  "city": "Lusaka",
  "rating": 49,
  "capacity": 7500,
  "founded": 1972,
  "badge": "/assets/badges/club_388.png",
  "stadiumImage": "/assets/stadiums/red-arrows-fc.jpg",
  "primaryColor": "#E60000",
  "secondaryColor": "#FFFFFF",
  "players": [
    {
      "name": "Kenny Mumba",
      "position": "GR",
      "nationality": "ZAM"
    },
    {
      "name": "Danny Munyao",
      "position": "GR",
      "nationality": "ZAM"
    },
    {
      "name": "Fackson Kapumbu",
      "position": "DEF",
      "nationality": "ZAM"
    },
    {
      "name": "Nickson Mubili",
      "position": "DEF",
      "nationality": "ZAM"
    },
    {
      "name": "Kebson Kamanga",
      "position": "DEF",
      "nationality": "ZAM"
    },
    {
      "name": "Zephaniah Phiri",
      "position": "DEF",
      "nationality": "ZAM"
    },
    {
      "name": "Michel Gesimo",
      "position": "DEF",
      "nationality": "COD"
    },
    {
      "name": "Chewe Mukuka",
      "position": "DEF",
      "nationality": "ZAM"
    },
    {
      "name": "Alassane Diarra",
      "position": "MED",
      "nationality": "MLI"
    },
    {
      "name": "Paul Katema",
      "position": "MED",
      "nationality": "ZAM"
    },
    {
      "name": "Godfrey Ngwenya",
      "position": "MED",
      "nationality": "ZAM"
    },
    {
      "name": "Saddam Yussuf Phiri",
      "position": "MED",
      "nationality": "ZAM"
    },
    {
      "name": "Bruce Musakanya",
      "position": "MED",
      "nationality": "ZAM"
    },
    {
      "name": "Lazarous Chishimba",
      "position": "MED",
      "nationality": "ZAM"
    },
    {
      "name": "Moyela Libamba",
      "position": "AV",
      "nationality": "ZAM"
    },
    {
      "name": "Ricky Banda",
      "position": "AV",
      "nationality": "ZAM"
    },
    {
      "name": "Twiza Chaibela",
      "position": "AV",
      "nationality": "ZAM"
    },
    {
      "name": "Francis Simwanza",
      "position": "AV",
      "nationality": "ZAM"
    },
    {
      "name": "Hope Katwishi",
      "position": "AV",
      "nationality": "ZAM"
    },
    {
      "name": "Angel Lubamba",
      "position": "AV",
      "nationality": "ZAM"
    }
  ]
},
{
  "id": 389,
  "name": "Cong An Ha Noi",
  "country": "VIE",
  "stadium": "Hang Day Stadium",
  "city": "Ha Noi",
  "rating": 54,
  "capacity": 22500,
  "founded": 2022,
  "badge": "/assets/badges/club_389.png",
  "stadiumImage": "/assets/stadiums/cong-an-ha-noi.jpg",
  "primaryColor": "#D50010",
  "secondaryColor": "#FFD500",
  "players": [
    {
      "name": "Nguyen Filip",
      "position": "GR",
      "nationality": "VIE"
    },
    {
      "name": "Y Eli Nie",
      "position": "GR",
      "nationality": "VIE"
    },
    {
      "name": "Frans Putros",
      "position": "DEF",
      "nationality": "IRQ"
    },
    {
      "name": "Cao Quang Vinh",
      "position": "DEF",
      "nationality": "VIE"
    },
    {
      "name": "Kévin Pham Ba",
      "position": "DEF",
      "nationality": "FRA"
    },
    {
      "name": "Bui Hoang Viet Anh",
      "position": "DEF",
      "nationality": "VIE"
    },
    {
      "name": "Doan Van Hau",
      "position": "DEF",
      "nationality": "VIE"
    },
    {
      "name": "Leygley Adou",
      "position": "DEF",
      "nationality": "VIE"
    },
    {
      "name": "Stefan Mauk",
      "position": "MED",
      "nationality": "AUS"
    },
    {
      "name": "Damià Sabater",
      "position": "MED",
      "nationality": "ESP"
    },
    {
      "name": "Nguyen Quang Hai",
      "position": "MED",
      "nationality": "VIE"
    },
    {
      "name": "Le Pham Thanh Long",
      "position": "MED",
      "nationality": "VIE"
    },
    {
      "name": "Hoang Van Toan",
      "position": "MED",
      "nationality": "VIE"
    },
    {
      "name": "Bui Xuan Thinh",
      "position": "MED",
      "nationality": "VIE"
    },
    {
      "name": "Brayan Perea",
      "position": "AV",
      "nationality": "COL"
    },
    {
      "name": "Alan Grafite",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "David Henen",
      "position": "AV",
      "nationality": "TOG"
    },
    {
      "name": "Léo Artur",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Nguyen Dinh Bac",
      "position": "AV",
      "nationality": "VIE"
    },
    {
      "name": "Dinh Thanh Binh",
      "position": "AV",
      "nationality": "VIE"
    }
  ]
},
{
  "id": 390,
  "name": "The Cong-Viettel FC",
  "country": "VIE",
  "stadium": "My Dinh National Stadium",
  "city": "Ha Noi",
  "rating": 51,
  "capacity": 40192,
  "founded": 1954,
  "badge": "/assets/badges/club_390.png",
  "stadiumImage": "/assets/stadiums/the-cong-viettel.jpg",
  "primaryColor": "#FF0829",
  "secondaryColor": "#FFFFFF",
  "players": [
    {
      "name": "Nguyen Van Viet",
      "position": "GR",
      "nationality": "VIE"
    },
    {
      "name": "Lawrence Caruso",
      "position": "GR",
      "nationality": "AUS"
    },
    {
      "name": "Lucão",
      "position": "DEF",
      "nationality": "BRA"
    },
    {
      "name": "Luong Chi Khai",
      "position": "DEF",
      "nationality": "VIE"
    },
    {
      "name": "Phan Tuan Tai",
      "position": "DEF",
      "nationality": "VIE"
    },
    {
      "name": "Bui Tien Dung",
      "position": "DEF",
      "nationality": "VIE"
    },
    {
      "name": "Nguyen Thanh Binh",
      "position": "DEF",
      "nationality": "VIE"
    },
    {
      "name": "Pham Trung Hieu",
      "position": "DEF",
      "nationality": "VIE"
    },
    {
      "name": "Wesley Natã",
      "position": "MED",
      "nationality": "BRA"
    },
    {
      "name": "André Luiz",
      "position": "MED",
      "nationality": "BRA"
    },
    {
      "name": "Khuat Van Khang",
      "position": "MED",
      "nationality": "VIE"
    },
    {
      "name": "Trieu Viet Hung",
      "position": "MED",
      "nationality": "VIE"
    },
    {
      "name": "Doan Ngoc Tan",
      "position": "MED",
      "nationality": "VIE"
    },
    {
      "name": "Dinh Xuan Tien",
      "position": "MED",
      "nationality": "VIE"
    },
    {
      "name": "Hernandes",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Lucas Ribamar",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Júnior Brandão",
      "position": "AV",
      "nationality": "BRA"
    },
    {
      "name": "Rimario",
      "position": "AV",
      "nationality": "JAM"
    },
    {
      "name": "Nham Manh Dung",
      "position": "AV",
      "nationality": "VIE"
    },
    {
      "name": "Tran Danh Trung",
      "position": "AV",
      "nationality": "VIE"
    }
  ]
},
  {
    "id": 391,
    "name": "Vanuatu United FC",
    "country": "VAN",
    "stadium": "Freshwater Stadium",
    "city": "Port Vila",
    "rating": 34,
    "capacity": 2000,
    "founded": 2025,
    "badge": "/assets/badges/club_391.png",
    "stadiumImage": "/assets/stadiums/vanuatu-united-fc.jpg",
    "primaryColor": "#080808",
    "secondaryColor": "#4A4A4A",
    "players": [
      {
        "name": "Matthew Acton",
        "position": "GR",
        "nationality": "AUS"
      },
      {
        "name": "Kalo Firiam",
        "position": "GR",
        "nationality": "VAN"
      },
      {
        "name": "Dgen Leo",
        "position": "GR",
        "nationality": "VAN"
      },
      {
        "name": "Michel Coulon",
        "position": "DEF",
        "nationality": "VAN"
      },
      {
        "name": "Jason Thomas",
        "position": "DEF",
        "nationality": "VAN"
      },
      {
        "name": "Kerry Iawak",
        "position": "DEF",
        "nationality": "VAN"
      },
      {
        "name": "Robea Haruel",
        "position": "DEF",
        "nationality": "VAN"
      },
      {
        "name": "Nicholas King",
        "position": "DEF",
        "nationality": "VAN"
      },
      {
        "name": "Edward Roqara",
        "position": "DEF",
        "nationality": "VAN"
      },
      {
        "name": "Andrew Toungon",
        "position": "DEF",
        "nationality": "VAN"
      },
      {
        "name": "William Cardona",
        "position": "MED",
        "nationality": "USA"
      },
      {
        "name": "Raoul Coulon",
        "position": "MED",
        "nationality": "VAN"
      },
      {
        "name": "Azariah Soromon",
        "position": "AV",
        "nationality": "VAN"
      },
      {
        "name": "Jordy Tasip",
        "position": "AV",
        "nationality": "VAN"
      },
      {
        "name": "Tony Kaltack",
        "position": "AV",
        "nationality": "VAN"
      },
      {
        "name": "Kaltfer Kaltack",
        "position": "AV",
        "nationality": "VAN"
      },
      {
        "name": "Kathy Iamak",
        "position": "AV",
        "nationality": "VAN"
      },
      {
        "name": "Luka Tioni",
        "position": "AV",
        "nationality": "VAN"
      }
    ]
  },
  {
    "id": 392,
    "name": "Nasaf Qarshi",
    "country": "UZB",
    "stadium": "Qarshi Markaziy",
    "city": "Qarshi",
    "rating": 59,
    "capacity": 22000,
    "founded": 1997,
    "badge": "/assets/badges/club_392.png",
    "stadiumImage": "/assets/stadiums/nasaf-qarshi.jpg",
    "primaryColor": "#830018",
    "secondaryColor": "#E6EE00",
    "players": [
      {
        "name": "Abduvohid Ne'matov",
        "position": "GR",
        "nationality": "UZB"
      },
      {
        "name": "Samandar Muratboyev",
        "position": "GR",
        "nationality": "UZB"
      },
      {
        "name": "Zafarmurod Abdurahmatov",
        "position": "DEF",
        "nationality": "UZB"
      },
      {
        "name": "Sharof Muhiddinov",
        "position": "DEF",
        "nationality": "UZB"
      },
      {
        "name": "Umarbek Eshmurodov",
        "position": "DEF",
        "nationality": "UZB"
      },
      {
        "name": "Oybek Rustamov",
        "position": "DEF",
        "nationality": "UZB"
      },
      {
        "name": "G'olib G'aybullayev",
        "position": "DEF",
        "nationality": "UZB"
      },
      {
        "name": "Abbos G'ulomov",
        "position": "DEF",
        "nationality": "UZB"
      },
      {
        "name": "Sardorbek Bahromov",
        "position": "MED",
        "nationality": "UZB"
      },
      {
        "name": "Adenis Shala",
        "position": "MED",
        "nationality": "KOS"
      },
      {
        "name": "Paata Ghudushauri",
        "position": "MED",
        "nationality": "GEO"
      },
      {
        "name": "Kingsley Sokari",
        "position": "MED",
        "nationality": "NGA"
      },
      {
        "name": "Bekjon Rahmatov",
        "position": "MED",
        "nationality": "UZB"
      },
      {
        "name": "Yashnarbek Berdirahmonov",
        "position": "MED",
        "nationality": "UZB"
      },
      {
        "name": "Bobur Abduxoliqov",
        "position": "AV",
        "nationality": "UZB"
      },
      {
        "name": "Yusuf Otubanjo",
        "position": "AV",
        "nationality": "NGA"
      },
      {
        "name": "Davronbek Usmonov",
        "position": "AV",
        "nationality": "UZB"
      },
      {
        "name": "Samandar Toirov",
        "position": "AV",
        "nationality": "UZB"
      },
      {
        "name": "Nazarbek Boboyorov",
        "position": "AV",
        "nationality": "UZB"
      },
      {
        "name": "Yahyo Ro'zimatov",
        "position": "AV",
        "nationality": "UZB"
      }
    ]
  },
  {
    "id": 393,
    "name": "Neftchi Farg'ona",
    "country": "UZB",
    "stadium": "Istiqlol Stadioni",
    "city": "Farg'ona",
    "rating": 63,
    "capacity": 20000,
    "founded": 1962,
    "badge": "/assets/badges/club_393.png",
    "stadiumImage": "/assets/stadiums/neftchi-farg-ona.jpg",
    "primaryColor": "#FFDE18",
    "secondaryColor": "#080808",
    "players": [
      {
        "name": "Botirali Ergashev",
        "position": "GR",
        "nationality": "UZB"
      },
      {
        "name": "Akbar To'rayev",
        "position": "GR",
        "nationality": "UZB"
      },
      {
        "name": "Koffi Kouao",
        "position": "DEF",
        "nationality": "CIV"
      },
      {
        "name": "Farruh Sayfiyev",
        "position": "DEF",
        "nationality": "UZB"
      },
      {
        "name": "Ibrohimhalil Yo'ldoshev",
        "position": "DEF",
        "nationality": "UZB"
      },
      {
        "name": "Abdulla Abdullayev",
        "position": "DEF",
        "nationality": "UZB"
      },
      {
        "name": "Bojan Ciger",
        "position": "DEF",
        "nationality": "SRB"
      },
      {
        "name": "Michel",
        "position": "DEF",
        "nationality": "BRA"
      },
      {
        "name": "Jamshid Iskanderov",
        "position": "MED",
        "nationality": "UZB"
      },
      {
        "name": "Ratinho",
        "position": "MED",
        "nationality": "BRA"
      },
      {
        "name": "Ikromjon Aliboev",
        "position": "MED",
        "nationality": "UZB"
      },
      {
        "name": "Abrorbek Ismoilov",
        "position": "MED",
        "nationality": "UZB"
      },
      {
        "name": "Bilolxon Toshmirzayev",
        "position": "MED",
        "nationality": "UZB"
      },
      {
        "name": "Rustambek Fomin",
        "position": "MED",
        "nationality": "UZB"
      },
      {
        "name": "Stipe Perica",
        "position": "AV",
        "nationality": "CRO"
      },
      {
        "name": "Marcus Forss",
        "position": "AV",
        "nationality": "FIN"
      },
      {
        "name": "Alisher Odilov",
        "position": "AV",
        "nationality": "UZB"
      },
      {
        "name": "Yan Sasse",
        "position": "AV",
        "nationality": "BRA"
      },
      {
        "name": "Zoran Marušić",
        "position": "AV",
        "nationality": "SRB"
      },
      {
        "name": "Vladimir Jovović",
        "position": "AV",
        "nationality": "MNE"
      }
    ]
  },
  {
    "id": 394,
    "name": "Paxtakor Toshkent",
    "country": "UZB",
    "stadium": "Paxtakor Stadioni",
    "city": "Toshkent",
    "rating": 63,
    "capacity": 35000,
    "founded": 1956,
    "badge": "/assets/badges/club_394.png",
    "stadiumImage": "/assets/stadiums/paxtakor-toshkent.jpg",
    "primaryColor": "#20204A",
    "secondaryColor": "#FFFFFF",
    "players": [
      {
        "name": "Vladimir Nazarov",
        "position": "GR",
        "nationality": "UZB"
      },
      {
        "name": "Sanjar Quvvatov",
        "position": "GR",
        "nationality": "UZB"
      },
      {
        "name": "Hojiakbar Alijonov",
        "position": "DEF",
        "nationality": "UZB"
      },
      {
        "name": "Sherzod Nasrullayev",
        "position": "DEF",
        "nationality": "UZB"
      },
      {
        "name": "Zaid Tahseen",
        "position": "DEF",
        "nationality": "IRQ"
      },
      {
        "name": "Muhammadrasul Abdumajidov",
        "position": "DEF",
        "nationality": "UZB"
      },
      {
        "name": "Morteza Pouraliganji",
        "position": "DEF",
        "nationality": "IRN"
      },
      {
        "name": "Dilshod Saitov",
        "position": "DEF",
        "nationality": "UZB"
      },
      {
        "name": "Flamarion",
        "position": "MED",
        "nationality": "BRA"
      },
      {
        "name": "Dostonbek Hamdamov",
        "position": "MED",
        "nationality": "UZB"
      },
      {
        "name": "Akmal Mozgovoy",
        "position": "MED",
        "nationality": "UZB"
      },
      {
        "name": "Sardor Sobirxo'jayev",
        "position": "MED",
        "nationality": "UZB"
      },
      {
        "name": "Abdurauf Bo'riyev",
        "position": "MED",
        "nationality": "UZB"
      },
      {
        "name": "Oybek Bozorov",
        "position": "MED",
        "nationality": "UZB"
      },
      {
        "name": "Bashar Resan",
        "position": "AV",
        "nationality": "IRQ"
      },
      {
        "name": "Aymen Hussein",
        "position": "AV",
        "nationality": "IRQ"
      },
      {
        "name": "Stephen Chinedu",
        "position": "AV",
        "nationality": "NGA"
      },
      {
        "name": "Davron To'laganov",
        "position": "AV",
        "nationality": "UZB"
      },
      {
        "name": "Dilshodbek Sharofiddinov",
        "position": "AV",
        "nationality": "UZB"
      },
      {
        "name": "Diyor Halikov",
        "position": "AV",
        "nationality": "UZB"
      }
    ]
  },
{
  "id": 395,
  "name": "Mjällby AIF",
  "country": "SWE",
  "stadium": "Strandvallen",
  "city": "Sölvesborg",
  "rating": 64,
  "capacity": 7500,
  "founded": 1939,
  "badge": "/assets/badges/club_395.png",
  "stadiumImage": "/assets/stadiums/mjallby-aif.jpg",
  "primaryColor": "#FFF600",
  "secondaryColor": "#080808",
  "players": [
    { "name": "Robin Wallinder", "position": "GR", "nationality": "SWE" },
    { "name": "Alexander Lundin", "position": "GR", "nationality": "SWE" },
    { "name": "Abdullah Iqbal", "position": "DEF", "nationality": "PAK" },
    { "name": "Axel Norén", "position": "DEF", "nationality": "SWE" },
    { "name": "Tom Pettersson", "position": "DEF", "nationality": "SWE" },
    { "name": "Max Nielsen", "position": "DEF", "nationality": "DEN" },
    { "name": "Tony Miettinen", "position": "DEF", "nationality": "FIN" },
    { "name": "Ludvig Svanberg", "position": "DEF", "nationality": "SWE" },
    { "name": "Jesper Gustavsson", "position": "MED", "nationality": "SWE" },
    { "name": "Mads Enggård", "position": "MED", "nationality": "DEN" },
    { "name": "Viktor Gustafson", "position": "MED", "nationality": "SWE" },
    { "name": "Áki Samuelsen", "position": "MED", "nationality": "FRO" },
    { "name": "Timo Stavitski", "position": "MED", "nationality": "FIN" },
    { "name": "Teo Helge", "position": "MED", "nationality": "SWE" },
    { "name": "Ali Youssef", "position": "AV", "nationality": "TUN" },
    { "name": "Jeppe Kjær", "position": "AV", "nationality": "DEN" },
    { "name": "Villiam Granath", "position": "AV", "nationality": "SWE" },
    { "name": "Jacob Bergström", "position": "AV", "nationality": "SWE" },
    { "name": "Olle Lindberg", "position": "AV", "nationality": "SWE" },
    { "name": "Paul Colley", "position": "AV", "nationality": "GAM" }
  ]
}
,
{
    "id": 396,
    "name": "Klubi i Futbollit Egnatia Rrogozhinë",
    "country": "ALB",
    "stadium": "Arena Egnatia",
    "city": "Rrogozhinë",
    "rating": 57,
    "capacity": 4000,
    "founded": 1934,
    "badge": "/assets/badges/club_396.png",
    "stadiumImage": "/assets/stadiums/kf-egnatia.jpg",
    "primaryColor": "#009494",
    "secondaryColor": "#080808",
    "players": [
      {
        "name": "Levan Tandilashvili",
        "position": "GR",
        "nationality": "GEO"
      },
      {
        "name": "Bruno Puja",
        "position": "GR",
        "nationality": "ALB"
      },
      {
        "name": "Fernando Medeiros",
        "position": "DEF",
        "nationality": "BRA"
      },
      {
        "name": "Guillem Jaime",
        "position": "DEF",
        "nationality": "ESP"
      },
      {
        "name": "Eneo Bitri",
        "position": "DEF",
        "nationality": "ALB"
      },
      {
        "name": "Eljon Sota",
        "position": "DEF",
        "nationality": "ALB"
      },
      {
        "name": "Edison Ndreca",
        "position": "DEF",
        "nationality": "ALB"
      },
      {
        "name": "Numan Ajetovikj",
        "position": "DEF",
        "nationality": "MKD"
      },
      {
        "name": "Albano Aleksi",
        "position": "MED",
        "nationality": "ALB"
      },
      {
        "name": "Altin Kryeziu",
        "position": "MED",
        "nationality": "KOS"
      },
      {
        "name": "Karim Loukili",
        "position": "MED",
        "nationality": "MAR"
      },
      {
        "name": "Ledio Beqja",
        "position": "MED",
        "nationality": "ALB"
      },
      {
        "name": "Ibrahim Diabaté",
        "position": "MED",
        "nationality": "CIV"
      },
      {
        "name": "Reis Bakalli",
        "position": "MED",
        "nationality": "ALB"
      },
      {
        "name": "Ildi Gruda",
        "position": "AV",
        "nationality": "ALB"
      },
      {
        "name": "Jurguens Montenegro",
        "position": "AV",
        "nationality": "CRC"
      },
      {
        "name": "Alessandro Albanese",
        "position": "AV",
        "nationality": "BEL"
      },
      {
        "name": "Soumaïla Bakayoko",
        "position": "AV",
        "nationality": "CIV"
      },
      {
        "name": "Daniel Adjessa",
        "position": "AV",
        "nationality": "CMR"
      },
      {
        "name": "Devid Hoxha",
        "position": "AV",
        "nationality": "ALB"
      }
    ]
  },
  {
    "id": 397,
    "name": "Inter Club d'Escaldes",
    "country": "AND",
    "stadium": "Estadi de la FAF",
    "city": "Les Escaldes-Engordany",
    "rating": 57,
    "capacity": 5108,
    "founded": 1991,
    "badge": "/assets/badges/club_397.png",
    "stadiumImage": "/assets/stadiums/inter-club-descaldes.jpg",
    "primaryColor": "#0031A4",
    "secondaryColor": "#080808",
    "players": [
      { "name": "Pol Freixanet", "position": "GR", "nationality": "ESP" },
      { "name": "Javi Díaz", "position": "GR", "nationality": "ESP" },
      { "name": "Jilmar", "position": "DEF", "nationality": "COL" },
      { "name": "Álex Sánchez", "position": "DEF", "nationality": "ESP" },
      { "name": "Robin Lafarge", "position": "DEF", "nationality": "FRA" },
      { "name": "Anwar Hernández", "position": "DEF", "nationality": "MEX" },
      { "name": "Marc Vargas", "position": "DEF", "nationality": "ESP" },
      { "name": "Jaouad Erraji", "position": "DEF", "nationality": "MAR" },
      { "name": "Antonio Otegui", "position": "MED", "nationality": "ESP" },
      { "name": "Rafinha", "position": "MED", "nationality": "ESP" },
      { "name": "Modric", "position": "MED", "nationality": "ESP" },
      { "name": "Víctor Alonso", "position": "MED", "nationality": "ESP" },
      { "name": "Yerai Dávila", "position": "MED", "nationality": "ESP" },
      { "name": "Lamine Diaby", "position": "MED", "nationality": "ESP" },
      { "name": "Domi Berlanga", "position": "AV", "nationality": "ESP" },
      { "name": "Maurizio Pochettino", "position": "AV", "nationality": "ESP" },
      { "name": "Juan Cámara", "position": "AV", "nationality": "ESP" },
      { "name": "Sule", "position": "AV", "nationality": "MLI" },
      { "name": "Borja Arellano", "position": "AV", "nationality": "ESP" },
      { "name": "Faysal Chouaib", "position": "AV", "nationality": "MAR" }
    ]
  },
{
    "id": 398,
    "name": "Atlético Petróleos de Luanda",
    "country": "ANG",
    "stadium": "Estádio 11 de Novembro",
    "city": "Luanda",
    "rating": 60,
    "capacity": 48000,
    "founded": 1980,
    "badge": "/assets/badges/club_398.png",
    "stadiumImage": "/assets/stadiums/petro-atletico.jpg",
    "primaryColor": "#FFF600",
    "secondaryColor": "#002083",
    "players": [
      {
        "name": "Neblú",
        "position": "GR",
        "nationality": "ANG"
      },
      {
        "name": "Hugo Marques",
        "position": "GR",
        "nationality": "ANG"
      },
      {
        "name": "Léo Bolgado",
        "position": "DEF",
        "nationality": "BRA"
      },
      {
        "name": "Núrio",
        "position": "DEF",
        "nationality": "ANG"
      },
      {
        "name": "António Hossi",
        "position": "DEF",
        "nationality": "ANG"
      },
      {
        "name": "Eddie Afonso",
        "position": "DEF",
        "nationality": "ANG"
      },
      {
        "name": "Kinito",
        "position": "DEF",
        "nationality": "ANG"
      },
      {
        "name": "Rúben Adérito",
        "position": "DEF",
        "nationality": "ANG"
      },
      {
        "name": "Pedro Aparício",
        "position": "MED",
        "nationality": "POR"
      },
      {
        "name": "Deybi Flores",
        "position": "MED",
        "nationality": "HON"
      },
      {
        "name": "Jonathan Toro",
        "position": "MED",
        "nationality": "HON"
      },
      {
        "name": "Mário Balbúrdia",
        "position": "MED",
        "nationality": "ANG"
      },
      {
        "name": "Jorge Pereira",
        "position": "MED",
        "nationality": "POR"
      },
      {
        "name": "Hélder Costa",
        "position": "MED",
        "nationality": "ANG"
      },
      {
        "name": "Ivan Cavaleiro",
        "position": "AV",
        "nationality": "ANG"
      },
      {
        "name": "Depú",
        "position": "AV",
        "nationality": "ANG"
      },
      {
        "name": "Tiago Reis",
        "position": "AV",
        "nationality": "BRA"
      },
      {
        "name": "Tiago Azulão",
        "position": "AV",
        "nationality": "BRA"
      },
      {
        "name": "Lucas João",
        "position": "AV",
        "nationality": "ANG"
      },
      {
        "name": "Vanilson",
        "position": "AV",
        "nationality": "ANG"
      }
    ]
  },
  {
    "id": 399,
    "name": "Wiliete Sport Clube de Benguela",
    "country": "ANG",
    "stadium": "Estádio Nacional de Ombaka",
    "city": "Benguela",
    "rating": 52,
    "capacity": 35000,
    "founded": 2018,
    "badge": "/assets/badges/club_399.png",
    "stadiumImage": "/assets/stadiums/wiliete-benguela.jpg",
    "primaryColor": "#39A46A",
    "secondaryColor": "#FFF600",
    "players": [
      {
        "name": "Beny",
        "position": "GR",
        "nationality": "ANG"
      },
      {
        "name": "Nayan Sena",
        "position": "GR",
        "nationality": "BRA"
      },
      {
        "name": "Karanga",
        "position": "DEF",
        "nationality": "ANG"
      },
      {
        "name": "Júnior Goiano",
        "position": "DEF",
        "nationality": "BRA"
      },
      {
        "name": "Wiwi",
        "position": "DEF",
        "nationality": "ANG"
      },
      {
        "name": "Carlos Balsa",
        "position": "DEF",
        "nationality": "ANG"
      },
      {
        "name": "Mindinho",
        "position": "DEF",
        "nationality": "ANG"
      },
      {
        "name": "Giovani Chipopolo",
        "position": "DEF",
        "nationality": "ANG"
      },
      {
        "name": "Gilberto",
        "position": "MED",
        "nationality": "ANG"
      },
      {
        "name": "Buba Jammeh",
        "position": "MED",
        "nationality": "GAM"
      },
      {
        "name": "Valter Monteiro",
        "position": "MED",
        "nationality": "ANG"
      },
      {
        "name": "Quaré",
        "position": "MED",
        "nationality": "ANG"
      },
      {
        "name": "Boucar Sidibé",
        "position": "MED",
        "nationality": "MLI"
      },
      {
        "name": "Mulé",
        "position": "MED",
        "nationality": "ANG"
      },
      {
        "name": "Mabululu",
        "position": "AV",
        "nationality": "ANG"
      },
      {
        "name": "Julinho",
        "position": "AV",
        "nationality": "ANG"
      },
      {
        "name": "Merdi Kafuti",
        "position": "AV",
        "nationality": "COD"
      },
      {
        "name": "Bello Lukman",
        "position": "AV",
        "nationality": "NGA"
      },
      {
        "name": "Filó",
        "position": "AV",
        "nationality": "ANG"
      },
      {
        "name": "César Cangué",
        "position": "AV",
        "nationality": "ANG"
      }
    ]
  },
  {
    "id": 400,
    "name": "Clube Desportivo Primeiro de Agosto",
    "country": "ANG",
    "stadium": "Estádio França Ndalu",
    "city": "Luanda",
    "rating": 50,
    "capacity": 20000,
    "founded": 1977,
    "badge": "/assets/badges/club_400.png",
    "stadiumImage": "/assets/stadiums/primeiro-de-agosto.jpg",
    "primaryColor": "#080808",
    "secondaryColor": "#CD0020",
    "players": [
      {
        "name": "Sebastião Coio",
        "position": "GR",
        "nationality": "ANG"
      },
      {
        "name": "Diego Washington",
        "position": "GR",
        "nationality": "BRA"
      },
      {
        "name": "Bonifácio Caetano",
        "position": "DEF",
        "nationality": "ANG"
      },
      {
        "name": "Venâncio Kukula",
        "position": "DEF",
        "nationality": "ANG"
      },
      {
        "name": "Mabelé",
        "position": "DEF",
        "nationality": "ANG"
      },
      {
        "name": "Josué Mungwengi",
        "position": "DEF",
        "nationality": "COD"
      },
      {
        "name": "Paulo Costa",
        "position": "DEF",
        "nationality": "ANG"
      },
      {
        "name": "Chicote",
        "position": "DEF",
        "nationality": "ANG"
      },
      {
        "name": "Macaia",
        "position": "MED",
        "nationality": "ANG"
      },
      {
        "name": "Calebi Yanda",
        "position": "MED",
        "nationality": "ANG"
      },
      {
        "name": "Bruno Manuel",
        "position": "MED",
        "nationality": "ANG"
      },
      {
        "name": "Fernandinho",
        "position": "MED",
        "nationality": "ANG"
      },
      {
        "name": "Felix Bulaya",
        "position": "MED",
        "nationality": "ZAM"
      },
      {
        "name": "Aguinaldo Matias",
        "position": "MED",
        "nationality": "ANG"
      },
      {
        "name": "Dago Tshibamba",
        "position": "AV",
        "nationality": "COD"
      },
      {
        "name": "Castro",
        "position": "AV",
        "nationality": "ANG"
      },
      {
        "name": "Obed Mayamba",
        "position": "AV",
        "nationality": "COD"
      },
      {
        "name": "Wilfred Nkaya",
        "position": "AV",
        "nationality": "CGO"
      },
      {
        "name": "Mabilson",
        "position": "AV",
        "nationality": "ANG"
      },
      {
        "name": "Rupson",
        "position": "AV",
        "nationality": "ANG"
      }
    ]
  },
  {
    "id": 401,
    "name": "Ararat-Armenia Yerevan",
    "country": "ARM",
    "stadium": "Vahagn Tumasyan Stadium",
    "city": "Yerevan",
    "rating": 62,
    "capacity": 3100,
    "founded": 2017,
    "badge": "/assets/badges/club_401.png",
    "stadiumImage": "/assets/stadiums/ararat-armenia-yerevan.jpg",
    "primaryColor": "#FFFFFF",
    "secondaryColor": "#080808",
    "players": [
      { "name": "João Bravim", "position": "GR", "nationality": "BRA" },
      { "name": "Arman Nersesyan", "position": "GR", "nationality": "ARM" },
      { "name": "Bruno Wilson", "position": "DEF", "nationality": "POR" },
      { "name": "Hugo Oliveira", "position": "DEF", "nationality": "POR" },
      { "name": "Julio Bueno", "position": "DEF", "nationality": "ARM" },
      { "name": "Edgar Grigoryan", "position": "DEF", "nationality": "ARM" },
      { "name": "Maxence Carlier", "position": "DEF", "nationality": "FRA" },
      { "name": "Kamo Hovhannisyan", "position": "DEF", "nationality": "ARM" },
      { "name": "Juan Balanta", "position": "MED", "nationality": "COL" },
      { "name": "Karen Muradyan", "position": "MED", "nationality": "ARM" },
      { "name": "Benny", "position": "MED", "nationality": "POR" },
      { "name": "Zidane Banjaqui", "position": "MED", "nationality": "GNB" },
      { "name": "Armen Ambartsumyan", "position": "MED", "nationality": "ARM" },
      { "name": "Alwyn Luheni Tera", "position": "MED", "nationality": "KEN" },
      { "name": "Artur Serobyan", "position": "AV", "nationality": "ARM" },
      { "name": "França", "position": "AV", "nationality": "BRA" },
      { "name": "Zhirayr Shaghoyan", "position": "AV", "nationality": "ARM" },
      { "name": "Alioune Ndour", "position": "AV", "nationality": "SEN" },
      { "name": "Sandro Lima", "position": "AV", "nationality": "BRA" },
      { "name": "Arayik Eloyan", "position": "AV", "nationality": "ARM" }
    ]
  },
  {
    "id": 402,
    "name": "Sporting Clube de Portugal",
    "country": "POR",
    "stadium": "Estádio José Alvalade",
    "city": "Lisbon",
    "capacity": 52000,
    "founded": 1906,
    "rating": 78,
    "badge": "/assets/badges/club_402.png",
    "stadiumImage": "/assets/stadiums/estadio-jose-alvalade.jpg",
    "primaryColor": "#186239",
    "secondaryColor": "#FFFFFF",
    "players": [
      { "name": "Rui Silva", "position": "GR", "nationality": "POR" },
      { "name": "Kaique", "position": "GR", "nationality": "BRA" },
      { "name": "Maximiliano Araújo", "position": "DEF", "nationality": "URU" },
      { "name": "Gonçalo Inácio", "position": "DEF", "nationality": "POR" },
      { "name": "Zeno Debast", "position": "DEF", "nationality": "BEL" },
      { "name": "Geny", "position": "DEF", "nationality": "MOZ" },
      { "name": "Iván Fresneda", "position": "DEF", "nationality": "ESP" },
      { "name": "Eduardo Quaresma", "position": "DEF", "nationality": "POR" },
      { "name": "Rodrigo Zalazar", "position": "MED", "nationality": "URU" },
      { "name": "Sergi Altimira", "position": "MED", "nationality": "ESP" },
      { "name": "Issa Doumbia", "position": "MED", "nationality": "ITA" },
      { "name": "João Simões", "position": "MED", "nationality": "POR" },
      { "name": "Silas Andersen", "position": "MED", "nationality": "DEN" },
      { "name": "Nuno Santos", "position": "MED", "nationality": "POR" },
      { "name": "Luis Suárez", "position": "AV", "nationality": "COL" },
      { "name": "Fotis Ioannidis", "position": "AV", "nationality": "GRE" },
      { "name": "Luís Guilherme", "position": "AV", "nationality": "BRA" },
      { "name": "Nestory Irankunda", "position": "AV", "nationality": "AUS" },
      { "name": "Flávio Gonçalves", "position": "AV", "nationality": "POR" },
      { "name": "Jesse Derry", "position": "AV", "nationality": "ENG" }
    ]
  },
  {
    "id": 403,
    "name": "Sport Clube União Torreense",
    "country": "POR",
    "stadium": "Estádio Manuel Marques",
    "city": "Torres Vedras",
    "rating": 62,
    "capacity": 12000,
    "founded": 2009,
    "badge": "/assets/badges/club_403.png",
    "stadiumImage": "/assets/stadiums/torreense.jpg",
    "primaryColor": "#E60000",
    "secondaryColor": "#FFFFFF",
    "players": [
      {
        "name": "Adriel",
        "position": "GR",
        "nationality": "BRA"
      },
      {
        "name": "Lucas Paes",
        "position": "GR",
        "nationality": "BRA"
      },
      {
        "name": "Javi Vázquez",
        "position": "DEF",
        "nationality": "ESP"
      },
      {
        "name": "Hugo Pérez",
        "position": "DEF",
        "nationality": "ESP"
      },
      {
        "name": "Mohamed Ali Diadié",
        "position": "DEF",
        "nationality": "MTN"
      },
      {
        "name": "Juan María Alcedo",
        "position": "DEF",
        "nationality": "ESP"
      },
      {
        "name": "Volnei",
        "position": "DEF",
        "nationality": "BRA"
      },
      {
        "name": "Stopira",
        "position": "DEF",
        "nationality": "CPV"
      },
      {
        "name": "Manu Pozo",
        "position": "MED",
        "nationality": "ESP"
      },
      {
        "name": "João Marques",
        "position": "MED",
        "nationality": "POR"
      },
      {
        "name": "Costinha",
        "position": "MED",
        "nationality": "POR"
      },
      {
        "name": "Alejandro Alfaro",
        "position": "MED",
        "nationality": "ESP"
      },
      {
        "name": "Joel Romero",
        "position": "MED",
        "nationality": "COL"
      },
      {
        "name": "Zé Breno",
        "position": "MED",
        "nationality": "BRA"
      },
      {
        "name": "Luis Quintero",
        "position": "AV",
        "nationality": "COL"
      },
      {
        "name": "Malik Abubakari",
        "position": "AV",
        "nationality": "GHA"
      },
      {
        "name": "Karem Zoabi",
        "position": "AV",
        "nationality": "ISR"
      },
      {
        "name": "Jorge Aguirre",
        "position": "AV",
        "nationality": "CUB"
      },
      {
        "name": "Carlos Reina",
        "position": "AV",
        "nationality": "ESP"
      },
      {
        "name": "Paulinho",
        "position": "AV",
        "nationality": "BRA"
      }
    ]
  },
  {
    "id": 404,
    "name": "Sport Lisboa e Benfica",
    "country": "POR",
    "stadium": "Estádio da Luz",
    "city": "Lisbon",
    "rating": 79,
    "capacity": 68100,
    "founded": 1904,
    "badge": "/assets/badges/club_404.png",
    "stadiumImage": "/assets/stadiums/sl-benfica.jpg",
    "primaryColor": "#CD1018",
    "secondaryColor": "#FFFFFF",
    "players": [
      {
        "name": "Anatolii Trubin",
        "position": "GR",
        "nationality": "UKR"
      },
      {
        "name": "Samuel Soares",
        "position": "GR",
        "nationality": "POR"
      },
      {
        "name": "Tomás Araújo",
        "position": "DEF",
        "nationality": "POR"
      },
      {
        "name": "Alexander Bah",
        "position": "DEF",
        "nationality": "DEN"
      },
      {
        "name": "Clément Lenglet",
        "position": "DEF",
        "nationality": "FRA"
      },
      {
        "name": "Samuel Dahl",
        "position": "DEF",
        "nationality": "SWE"
      },
      {
        "name": "Souffian El Karouani",
        "position": "DEF",
        "nationality": "MAR"
      },
      {
        "name": "Martim Pereira",
        "position": "DEF",
        "nationality": "POR"
      },
      {
        "name": "Gianluca Prestianni",
        "position": "MED",
        "nationality": "ARG"
      },
      {
        "name": "Fredrik Aursnes",
        "position": "MED",
        "nationality": "NOR"
      },
      {
        "name": "João Palhinha",
        "position": "MED",
        "nationality": "POR"
      },
      {
        "name": "Andreas Schjelderup",
        "position": "MED",
        "nationality": "NOR"
      },
      {
        "name": "Claudio Echeverri",
        "position": "MED",
        "nationality": "ARG"
      },
      {
        "name": "Deivid Vieira",
        "position": "MED",
        "nationality": "BRA"
      },
      {
        "name": "Vangelis Pavlidis",
        "position": "AV",
        "nationality": "GRE"
      },
      {
        "name": "Rafa",
        "position": "AV",
        "nationality": "POR"
      },
      {
        "name": "Jhon Durán",
        "position": "AV",
        "nationality": "COL"
      },
      {
        "name": "Tiago Rodrigues",
        "position": "AV",
        "nationality": "POR"
      },
      {
        "name": "Alan Santos",
        "position": "AV",
        "nationality": "BRA"
      },
      {
        "name": "Anisse Saidi",
        "position": "AV",
        "nationality": "TUN"
      }
    ]
  },
  {
    "id": 405,
    "name": "Futebol Clube do Porto",
    "country": "POR",
    "stadium": "Estádio do Dragão",
    "city": "Porto",
    "rating": 80,
    "capacity": 50033,
    "founded": 1893,
    "badge": "/assets/badges/club_405.png",
    "stadiumImage": "/assets/stadiums/fc-porto.jpg",
    "primaryColor": "#FFFFFF",
    "secondaryColor": "#20397B",
    "players": [
      {
        "name": "Diogo Costa",
        "position": "GR",
        "nationality": "POR"
      },
      {
        "name": "Cláudio Ramos",
        "position": "GR",
        "nationality": "POR"
      },
      {
        "name": "Jakub Kiwior",
        "position": "DEF",
        "nationality": "POL"
      },
      {
        "name": "Jan Bednarek",
        "position": "DEF",
        "nationality": "POL"
      },
      {
        "name": "Alberto Costa",
        "position": "DEF",
        "nationality": "POR"
      },
      {
        "name": "Pablo Rosario",
        "position": "DEF",
        "nationality": "DOM"
      },
      {
        "name": "Nehuén Pérez",
        "position": "DEF",
        "nationality": "ARG"
      },
      {
        "name": "Souza",
        "position": "DEF",
        "nationality": "BRA"
      },
      {
        "name": "Victor Froholdt",
        "position": "MED",
        "nationality": "DEN"
      },
      {
        "name": "Gabri Veiga",
        "position": "MED",
        "nationality": "ESP"
      },
      {
        "name": "William Gomes",
        "position": "MED",
        "nationality": "BRA"
      },
      {
        "name": "Hwang In-Beom",
        "position": "MED",
        "nationality": "KOR"
      },
      {
        "name": "Séko Fofana",
        "position": "MED",
        "nationality": "CIV"
      },
      {
        "name": "Gideon Otabil",
        "position": "MED",
        "nationality": "GHA"
      },
      {
        "name": "Pepê",
        "position": "AV",
        "nationality": "BRA"
      },
      {
        "name": "Samu Aghehowa",
        "position": "AV",
        "nationality": "ESP"
      },
      {
        "name": "Santiago Giménez",
        "position": "AV",
        "nationality": "MEX"
      },
      {
        "name": "André Silva",
        "position": "AV",
        "nationality": "POR"
      },
      {
        "name": "Oskar Pietuszewski",
        "position": "AV",
        "nationality": "POL"
      },
      {
        "name": "Gabriel Mec",
        "position": "AV",
        "nationality": "BRA"
      }
    ]
  },
  {
    "id": 406,
    "name": "Sporting Clube de Braga",
    "country": "POR",
    "stadium": "Estádio Municipal de Braga",
    "city": "Braga",
    "rating": 75,
    "capacity": 30286,
    "founded": 1921,
    "badge": "/assets/badges/club_406.png",
    "stadiumImage": "/assets/stadiums/sc-braga.jpg",
    "primaryColor": "#CD1018",
    "secondaryColor": "#FFFFFF",
    "players": [
      {
        "name": "Bernardo Fontes",
        "position": "GR",
        "nationality": "BRA"
      },
      {
        "name": "Lukas Pelegrin",
        "position": "GR",
        "nationality": "SVK"
      },
      {
        "name": "Víctor Gómez",
        "position": "DEF",
        "nationality": "ESP"
      },
      {
        "name": "Gustaf Lagerbielke",
        "position": "DEF",
        "nationality": "SWE"
      },
      {
        "name": "Vitor Carvalho",
        "position": "DEF",
        "nationality": "BRA"
      },
      {
        "name": "Sikou Niakaté",
        "position": "DEF",
        "nationality": "MLI"
      },
      {
        "name": "Diogo Travassos",
        "position": "DEF",
        "nationality": "POR"
      },
      {
        "name": "Bright Arrey-Mbi",
        "position": "DEF",
        "nationality": "GER"
      },
      {
        "name": "João Moutinho",
        "position": "MED",
        "nationality": "POR"
      },
      {
        "name": "Demir Ege Tıknaz",
        "position": "MED",
        "nationality": "TUR"
      },
      {
        "name": "Mario Dorgeles",
        "position": "MED",
        "nationality": "CIV"
      },
      {
        "name": "Gabriel Silva",
        "position": "MED",
        "nationality": "BRA"
      },
      {
        "name": "Jean-Baptiste Gorby",
        "position": "MED",
        "nationality": "FRA"
      },
      {
        "name": "Diego Rodrigues",
        "position": "MED",
        "nationality": "POR"
      },
      {
        "name": "Ricardo Horta",
        "position": "AV",
        "nationality": "POR"
      },
      {
        "name": "Pau Víctor",
        "position": "AV",
        "nationality": "ESP"
      },
      {
        "name": "Jonas Wind",
        "position": "AV",
        "nationality": "DEN"
      },
      {
        "name": "Jovan Milošević",
        "position": "AV",
        "nationality": "SRB"
      },
      {
        "name": "Sayfiddin Sodiqov",
        "position": "AV",
        "nationality": "UZB"
      },
      {
        "name": "Ronaldir Catatau",
        "position": "AV",
        "nationality": "BRA"
      }
    ]
  },
  {
    "id": 407,
    "name": "Beşiktaş A.Ş.",
    "country": "TUR",
    "stadium": "Tüpraş Stadyumu Beşiktaş İnönü Spor Kompleksi",
    "city": "İstanbul",
    "rating": 75,
    "capacity": 42445,
    "founded": 1903,
    "badge": "/assets/badges/club_407.png",
    "stadiumImage": "/assets/stadiums/tupras-stadyumu-besiktas.jpg",
    "primaryColor": "#080808",
    "secondaryColor": "#F6F6F6",
    "players": [
      { "name": "Alexander Nübel", "position": "GR", "nationality": "GER" },
      { "name": "Doğan Alemdar", "position": "GR", "nationality": "TUR" },
      { "name": "Emmanuel Agbadou", "position": "DEF", "nationality": "CIV" },
      { "name": "Emirhan Topçu", "position": "DEF", "nationality": "TUR" },
      { "name": "Amir Murillo", "position": "DEF", "nationality": "PAN" },
      { "name": "Tiago Djaló", "position": "DEF", "nationality": "POR" },
      { "name": "Rıdvan Yılmaz", "position": "DEF", "nationality": "TUR" },
      { "name": "Kassoum Ouattara", "position": "DEF", "nationality": "CIV" },
      { "name": "Orkun Kökçü", "position": "MED", "nationality": "TUR" },
      { "name": "Salih Özcan", "position": "MED", "nationality": "TUR" },
      { "name": "Ernest Poku", "position": "MED", "nationality": "NED" },
      { "name": "Václav Černý", "position": "MED", "nationality": "CZE" },
      { "name": "Junior Olaitan", "position": "MED", "nationality": "BEN" },
      { "name": "Fabio Miretti", "position": "MED", "nationality": "ITA" },
      { "name": "Leandro Trossard", "position": "AV", "nationality": "BEL" },
      { "name": "Dušan Vlahović", "position": "AV", "nationality": "SRB" },
      { "name": "Oh Hyeon-Gyu", "position": "AV", "nationality": "KOR" },
      { "name": "Milot Rashica", "position": "AV", "nationality": "KOS" },
      { "name": "Semih Kılıçsoy", "position": "AV", "nationality": "TUR" },
      { "name": "Mustafa Hekimoğlu", "position": "AV", "nationality": "TUR" }
    ]
  },
  {
    "id": 408,
    "name": "Galatasaray A.Ş.",
    "country": "TUR",
    "stadium": "Ali Sami Yen Spor Kompleksi Rams Park Stadyumu",
    "city": "İstanbul",
    "rating": 79,
    "capacity": 53978,
    "founded": 1905,
    "badge": "/assets/badges/club_408.png",
    "stadiumImage": "/assets/stadiums/rams-park-galatasaray.jpg",
    "primaryColor": "#A42039",
    "secondaryColor": "#FFB410",
    "players": [
      { "name": "Uğurcan Çakır", "position": "GR", "nationality": "TUR" },
      { "name": "Günay Güvenç", "position": "GR", "nationality": "TUR" },
      { "name": "Davinson Sánchez", "position": "DEF", "nationality": "COL" },
      { "name": "Wilfried Singo", "position": "DEF", "nationality": "CIV" },
      { "name": "Roland Sallai", "position": "DEF", "nationality": "HUN" },
      { "name": "Abdülkerim Bardakcı", "position": "DEF", "nationality": "TUR" },
      { "name": "Eren Elmalı", "position": "DEF", "nationality": "TUR" },
      { "name": "Ismail Jakobs", "position": "DEF", "nationality": "SEN" },
      { "name": "Lucas Torreira", "position": "MED", "nationality": "URU" },
      { "name": "Leroy Sané", "position": "MED", "nationality": "GER" },
      { "name": "Gabriel Sara", "position": "MED", "nationality": "BRA" },
      { "name": "Yunus Akgün", "position": "MED", "nationality": "TUR" },
      { "name": "Alexey Batrakov", "position": "MED", "nationality": "RUS" },
      { "name": "İlkay Gündoğan", "position": "MED", "nationality": "GER" },
      { "name": "Victor Osimhen", "position": "AV", "nationality": "NGA" },
      { "name": "Rafael Leão", "position": "AV", "nationality": "POR" },
      { "name": "Barış Alper Yılmaz", "position": "AV", "nationality": "TUR" },
      { "name": "Deniz Gül", "position": "AV", "nationality": "TUR" },
      { "name": "Ada Yüzgeç", "position": "AV", "nationality": "TUR" },
      { "name": "Efe Gündal", "position": "AV", "nationality": "TUR" }
    ]
  },
  {
    "id": 409,
    "name": "Fenerbahçe A.Ş.",
    "country": "TUR",
    "stadium": "Chobani Stadyumu Fenerbahçe Şükrü Saraçoğlu Spor Kompleksi",
    "city": "İstanbul",
    "rating": 78,
    "capacity": 47430,
    "founded": 1907,
    "badge": "/assets/badges/club_409.png",
    "stadiumImage": "/assets/stadiums/sukru-saracoglu-fenerbahce.jpg",
    "primaryColor": "#E6DE00",
    "secondaryColor": "#002973",
    "players": [
      { "name": "Ederson", "position": "GR", "nationality": "BRA" },
      { "name": "Mert Günok", "position": "GR", "nationality": "TUR" },
      { "name": "Nathan Aké", "position": "DEF", "nationality": "NED" },
      { "name": "Milan Škriniar", "position": "DEF", "nationality": "SVK" },
      { "name": "Nélson Semedo", "position": "DEF", "nationality": "POR" },
      { "name": "Archie Brown", "position": "DEF", "nationality": "ENG" },
      { "name": "Jayden Oosterwolde", "position": "DEF", "nationality": "NED" },
      { "name": "Mert Müldür", "position": "DEF", "nationality": "TUR" },
      { "name": "Mattéo Guendouzi", "position": "MED", "nationality": "FRA" },
      { "name": "N'Golo Kanté", "position": "MED", "nationality": "FRA" },
      { "name": "İsmail Yüksek", "position": "MED", "nationality": "TUR" },
      { "name": "İrfan Can Kahveci", "position": "MED", "nationality": "TUR" },
      { "name": "Oğuz Aydın", "position": "MED", "nationality": "TUR" },
      { "name": "Mert Hakan Yandaş", "position": "MED", "nationality": "TUR" },
      { "name": "Mason Greenwood", "position": "AV", "nationality": "JAM" },
      { "name": "Marco Asensio", "position": "AV", "nationality": "ESP" },
      { "name": "Vedat Muriqi", "position": "AV", "nationality": "KOS" },
      { "name": "Romelu Lukaku", "position": "AV", "nationality": "BEL" },
      { "name": "Kerem Aktürkoğlu", "position": "AV", "nationality": "TUR" },
      { "name": "Dorgéles Néné", "position": "AV", "nationality": "MLI" }
    ]
  },
  {
    "id": 410,
    "name": "Trabzonspor A.Ş.",
    "country": "TUR",
    "stadium": "Şenol Güneş Spor Kompleksi Papara Park Stadyumu",
    "city": "Trabzon",
    "rating": 73,
    "capacity": 40782,
    "founded": 1967,
    "badge": "/assets/badges/club_410.png",
    "stadiumImage": "/assets/stadiums/papara-park-trabzonspor.jpg",
    "primaryColor": "#629CC5",
    "secondaryColor": "#FFFFFF",
    "players": [
      { "name": "André Onana", "position": "GR", "nationality": "CMR" },
      { "name": "Onuralp Çevikkan", "position": "GR", "nationality": "TUR" },
      { "name": "Fabinho", "position": "DEF", "nationality": "BRA" },
      { "name": "Sidny Lopes Cabral", "position": "DEF", "nationality": "CPV" },
      { "name": "Mustafa Eskihellaç", "position": "DEF", "nationality": "TUR" },
      { "name": "Arsenii Batahov", "position": "DEF", "nationality": "UKR" },
      { "name": "Wagner Pina", "position": "DEF", "nationality": "CPV" },
      { "name": "Stefan Savić", "position": "DEF", "nationality": "MNE" },
      { "name": "Batista Mendy", "position": "MED", "nationality": "FRA" },
      { "name": "Tim Jabol-Folcarelli", "position": "MED", "nationality": "FRA" },
      { "name": "Ruslan Malinovskyi", "position": "MED", "nationality": "UKR" },
      { "name": "Ozan Tufan", "position": "MED", "nationality": "TUR" },
      { "name": "Noah Saviolo", "position": "MED", "nationality": "POR" },
      { "name": "Benjamin Bouchouari", "position": "MED", "nationality": "MAR" },
      { "name": "Mohamed Salah", "position": "AV", "nationality": "EGY" },
      { "name": "Franculino", "position": "AV", "nationality": "GNB" },
      { "name": "Ernest Muçi", "position": "AV", "nationality": "ALB" },
      { "name": "Paul Onuachu", "position": "AV", "nationality": "NGA" },
      { "name": "Aral Şimşir", "position": "AV", "nationality": "TUR" },
      { "name": "Umut Nayir", "position": "AV", "nationality": "TUR" }
    ]
  }
,
  {
    "id": 411,
    "name": "Jagiellonia Białystok",
    "country": "POL",
    "stadium": "Stadion Miejski w Białymstoku",
    "city": "Białystok",
    "rating": 65,
    "capacity": 22386,
    "founded": 1920,
    "badge": "/assets/badges/club_411.png",
    "stadiumImage": "/assets/stadiums/jagiellonia-bialystok.jpg",
    "primaryColor": "#FFDE08",
    "secondaryColor": "#080808",
    "players": [
      {
        "name": "Sławomir Abramowicz",
        "position": "GR",
        "nationality": "POL"
      },
      {
        "name": "Michał Perchel",
        "position": "GR",
        "nationality": "POL"
      },
      {
        "name": "Bernardo Vital",
        "position": "DEF",
        "nationality": "POR"
      },
      {
        "name": "Norbert Wojtuszek",
        "position": "DEF",
        "nationality": "POL"
      },
      {
        "name": "Bartłomiej Wdowik",
        "position": "DEF",
        "nationality": "POL"
      },
      {
        "name": "Rodrigo Conceição",
        "position": "DEF",
        "nationality": "POR"
      },
      {
        "name": "Yuki Kobayashi",
        "position": "DEF",
        "nationality": "JPN"
      },
      {
        "name": "Guilherme Montóia",
        "position": "DEF",
        "nationality": "POR"
      },
      {
        "name": "Sergio Lozano",
        "position": "MED",
        "nationality": "ESP"
      },
      {
        "name": "Hampus Finndell",
        "position": "MED",
        "nationality": "SWE"
      },
      {
        "name": "Taras Romanczuk",
        "position": "MED",
        "nationality": "POL"
      },
      {
        "name": "Kajetan Szmyt",
        "position": "MED",
        "nationality": "POL"
      },
      {
        "name": "Anders Klynge",
        "position": "MED",
        "nationality": "DEN"
      },
      {
        "name": "Jeremy Agbonifo",
        "position": "MED",
        "nationality": "SWE"
      },
      {
        "name": "Jesús Imaz",
        "position": "AV",
        "nationality": "ESP"
      },
      {
        "name": "Ousmane Sow",
        "position": "AV",
        "nationality": "SEN"
      },
      {
        "name": "Nik Prelec",
        "position": "AV",
        "nationality": "SVN"
      },
      {
        "name": "Kamil Jóźwiak",
        "position": "AV",
        "nationality": "POL"
      },
      {
        "name": "Youssuf Sylla",
        "position": "AV",
        "nationality": "BEL"
      },
      {
        "name": "Dimitris Rallis",
        "position": "AV",
        "nationality": "GRE"
      }
    ]
  },
  {
    "id": 412,
    "name": "Lech Poznań",
    "country": "POL",
    "stadium": "Poznań Stadium",
    "city": "Poznań",
    "rating": 66,
    "capacity": 42837,
    "founded": 1922,
    "badge": "/assets/badges/club_412.png",
    "stadiumImage": "/assets/stadiums/lech-poznan.jpg",
    "primaryColor": "#316AB4",
    "secondaryColor": "#FFFFFF",
    "players": [
      {
        "name": "Mateusz Lis",
        "position": "GR",
        "nationality": "POL"
      },
      {
        "name": "Adrian Kostrzewski",
        "position": "GR",
        "nationality": "POL"
      },
      {
        "name": "Terry Yegbe",
        "position": "DEF",
        "nationality": "GHA"
      },
      {
        "name": "Joel Pereira",
        "position": "DEF",
        "nationality": "POR"
      },
      {
        "name": "Robert Gumny",
        "position": "DEF",
        "nationality": "POL"
      },
      {
        "name": "Michał Gurgul",
        "position": "DEF",
        "nationality": "POL"
      },
      {
        "name": "Mateusz Skrzypczak",
        "position": "DEF",
        "nationality": "POL"
      },
      {
        "name": "João Moutinho",
        "position": "DEF",
        "nationality": "POR"
      },
      {
        "name": "Patrik Wålemark",
        "position": "MED",
        "nationality": "SWE"
      },
      {
        "name": "Gustav Berggren",
        "position": "MED",
        "nationality": "SWE"
      },
      {
        "name": "Leo Bengtsson",
        "position": "MED",
        "nationality": "SWE"
      },
      {
        "name": "Antoni Kozubal",
        "position": "MED",
        "nationality": "POL"
      },
      {
        "name": "Radosław Murawski",
        "position": "MED",
        "nationality": "POL"
      },
      {
        "name": "Filip Jagiełło",
        "position": "MED",
        "nationality": "POL"
      },
      {
        "name": "Mikael Ishak",
        "position": "AV",
        "nationality": "SWE"
      },
      {
        "name": "Allahyar Sayyadmanesh",
        "position": "AV",
        "nationality": "IRN"
      },
      {
        "name": "Pablo Rodríguez",
        "position": "AV",
        "nationality": "ESP"
      },
      {
        "name": "Luis Palma",
        "position": "AV",
        "nationality": "HON"
      },
      {
        "name": "Ali Gholizadeh",
        "position": "AV",
        "nationality": "IRN"
      },
      {
        "name": "Daniel Håkans",
        "position": "AV",
        "nationality": "FIN"
      }
    ]
  },
{
  "id": 413,
  "name": "Lion City Sailors FC",
  "country": "SGP",
  "stadium": "Jalan Besar Stadium",
  "city": "Bishan",
  "rating": 60,
  "capacity": 8000,
  "founded": 2020,
  "badge": "/assets/badges/club_413.png",
  "stadiumImage": "/assets/stadiums/lion-city-sailors.jpg",
  "primaryColor": "#FFFFFF",
  "secondaryColor": "#0052D5",
  "players": [
    {
      "name": "Victor Aznar",
      "position": "GR",
      "nationality": "BRA"
    },
    {
      "name": "Ivan Sušak",
      "position": "GR",
      "nationality": "CRO"
    },
    {
      "name": "Toni Datković",
      "position": "DEF",
      "nationality": "CRO"
    },
    {
      "name": "Hugo Gomes",
      "position": "DEF",
      "nationality": "BRA"
    },
    {
      "name": "Bailey Wright",
      "position": "DEF",
      "nationality": "AUS"
    },
    {
      "name": "Ryhan Stewart",
      "position": "DEF",
      "nationality": "SGP"
    },
    {
      "name": "Jorge Karseladze",
      "position": "DEF",
      "nationality": "GEO"
    },
    {
      "name": "Diogo Costa",
      "position": "DEF",
      "nationality": "POR"
    },
    {
      "name": "Bart Ramselaar",
      "position": "MED",
      "nationality": "NED"
    },
    {
      "name": "Giovanni Haag",
      "position": "MED",
      "nationality": "FRA"
    },
    {
      "name": "Tsiy-William Ndenge",
      "position": "MED",
      "nationality": "CMR"
    },
    {
      "name": "Kyoga Nakamura",
      "position": "MED",
      "nationality": "SGP"
    },
    {
      "name": "Song Ui-Young",
      "position": "MED",
      "nationality": "SGP"
    },
    {
      "name": "Hariss Harun",
      "position": "MED",
      "nationality": "SGP"
    },
    {
      "name": "Lennart Thy",
      "position": "AV",
      "nationality": "GER"
    },
    {
      "name": "Matthias Phaëton",
      "position": "AV",
      "nationality": "GLP"
    },
    {
      "name": "Antonio Mance",
      "position": "AV",
      "nationality": "CRO"
    },
    {
      "name": "Bobby Adekanye",
      "position": "AV",
      "nationality": "NED"
    },
    {
      "name": "Ilhan Fandi",
      "position": "AV",
      "nationality": "SGP"
    },
    {
      "name": "Shawal Anuar",
      "position": "AV",
      "nationality": "SGP"
    }
  ]
},
{
  "id": 414,
  "name": "Tampines Rovers FC",
  "country": "SGP",
  "stadium": "Our Tampines Hub",
  "city": "Tampines",
  "rating": 42,
  "capacity": 5200,
  "founded": 1945,
  "badge": "/assets/badges/club_414.png",
  "stadiumImage": "/assets/stadiums/tampines-rovers.jpg",
  "primaryColor": "#FFF600",
  "secondaryColor": "#101010",
  "players": [
    {
      "name": "Syazwan Buhari",
      "position": "GR",
      "nationality": "SGP"
    },
    {
      "name": "Zharfan Rohaizad",
      "position": "GR",
      "nationality": "SGP"
    },
    {
      "name": "Irfan Fandi",
      "position": "DEF",
      "nationality": "SGP"
    },
    {
      "name": "Dylan Fox",
      "position": "DEF",
      "nationality": "AUS"
    },
    {
      "name": "Seiga Sumi",
      "position": "DEF",
      "nationality": "JPN"
    },
    {
      "name": "Amirul Adli",
      "position": "DEF",
      "nationality": "SGP"
    },
    {
      "name": "Irfan Najeeb",
      "position": "DEF",
      "nationality": "SGP"
    },
    {
      "name": "Jacob Mahler",
      "position": "DEF",
      "nationality": "SGP"
    },
    {
      "name": "Koya Kazama",
      "position": "MED",
      "nationality": "JPN"
    },
    {
      "name": "Shodai Yokoyama",
      "position": "MED",
      "nationality": "JPN"
    },
    {
      "name": "Shah Shahiran",
      "position": "MED",
      "nationality": "SGP"
    },
    {
      "name": "Ong Yu En",
      "position": "MED",
      "nationality": "SGP"
    },
    {
      "name": "Iman Hakim Ibrahim",
      "position": "MED",
      "nationality": "SGP"
    },
    {
      "name": "Aaryan Ishmael",
      "position": "MED",
      "nationality": "SGP"
    },
    {
      "name": "Hide Higashikawa",
      "position": "AV",
      "nationality": "JPN"
    },
    {
      "name": "Yuki Kobayashi",
      "position": "AV",
      "nationality": "JPN"
    },
    {
      "name": "Faris Ramli",
      "position": "AV",
      "nationality": "SGP"
    },
    {
      "name": "Yuma Kimura",
      "position": "AV",
      "nationality": "JPN"
    },
    {
      "name": "Naufal Mohamad",
      "position": "AV",
      "nationality": "SGP"
    },
    {
      "name": "Rasul Ramli",
      "position": "AV",
      "nationality": "SGP"
    }
  ]
}
,
{
  "id": 415,
  "name": "Celtic FC",
  "country": "SCO",
  "stadium": "Celtic Park",
  "city": "Glasgow",
  "rating": 72,
  "capacity": 60363,
  "founded": 1888,
  "badge": "/assets/badges/club_415.png",
  "stadiumImage": "/assets/stadiums/celtic.jpg",
  "primaryColor": "#08A429",
  "secondaryColor": "#FFFFFF",
  "players": [
    {
      "name": "Sam Johnstone",
      "position": "GR",
      "nationality": "ENG"
    },
    {
      "name": "Viljami Sinisalo",
      "position": "GR",
      "nationality": "FIN"
    },
    {
      "name": "Cameron Carter-Vickers",
      "position": "DEF",
      "nationality": "USA"
    },
    {
      "name": "Kieran Tierney",
      "position": "DEF",
      "nationality": "SCO"
    },
    {
      "name": "Alistair Johnston",
      "position": "DEF",
      "nationality": "CAN"
    },
    {
      "name": "Jordan Lotomba",
      "position": "DEF",
      "nationality": "SUI"
    },
    {
      "name": "Liam Scales",
      "position": "DEF",
      "nationality": "IRL"
    },
    {
      "name": "Auston Trusty",
      "position": "DEF",
      "nationality": "USA"
    },
    {
      "name": "Mika Baur",
      "position": "MED",
      "nationality": "GER"
    },
    {
      "name": "Benjamin Nygren",
      "position": "MED",
      "nationality": "SWE"
    },
    {
      "name": "Callum McGregor",
      "position": "MED",
      "nationality": "SCO"
    },
    {
      "name": "Oliver Sørensen",
      "position": "MED",
      "nationality": "DEN"
    },
    {
      "name": "Alex Oxlade-Chamberlain",
      "position": "MED",
      "nationality": "ENG"
    },
    {
      "name": "Luke McCowan",
      "position": "MED",
      "nationality": "SCO"
    },
    {
      "name": "Jota",
      "position": "AV",
      "nationality": "POR"
    },
    {
      "name": "Kasper Høgh",
      "position": "AV",
      "nationality": "DEN"
    },
    {
      "name": "Camilo Durán",
      "position": "AV",
      "nationality": "COL"
    },
    {
      "name": "Haissem Hassan",
      "position": "AV",
      "nationality": "EGY"
    },
    {
      "name": "Sebastian Tounekti",
      "position": "AV",
      "nationality": "TUN"
    },
    {
      "name": "Yang Hyunjun",
      "position": "AV",
      "nationality": "KOR"
    }
  ]
},
{
  "id": 416,
  "name": "Heart of Midlothian",
  "country": "SCO",
  "stadium": "Tynecastle Park",
  "city": "Edinburgh",
  "rating": 65,
  "capacity": 20099,
  "founded": 1874,
  "badge": "/assets/badges/club_416.png",
  "stadiumImage": "/assets/stadiums/hearts.jpg",
  "primaryColor": "#4A1829",
  "secondaryColor": "#FFFFFF",
  "players": [
    {
      "name": "Beau Reus",
      "position": "GR",
      "nationality": "NED"
    },
    {
      "name": "Zander Clark",
      "position": "GR",
      "nationality": "SCO"
    },
    {
      "name": "Craig Halkett",
      "position": "DEF",
      "nationality": "SCO"
    },
    {
      "name": "Oisin McEntee",
      "position": "DEF",
      "nationality": "IRL"
    },
    {
      "name": "Harry Milne",
      "position": "DEF",
      "nationality": "SCO"
    },
    {
      "name": "Jordi Altena",
      "position": "DEF",
      "nationality": "NED"
    },
    {
      "name": "Stuart Findlay",
      "position": "DEF",
      "nationality": "SCO"
    },
    {
      "name": "Malachi Fagan-Walcott",
      "position": "DEF",
      "nationality": "ENG"
    },
    {
      "name": "Josh McPake",
      "position": "MED",
      "nationality": "SCO"
    },
    {
      "name": "Eduardo Ageu",
      "position": "MED",
      "nationality": "BRA"
    },
    {
      "name": "Tom Renaud",
      "position": "MED",
      "nationality": "FRA"
    },
    {
      "name": "Blair Spittal",
      "position": "MED",
      "nationality": "SCO"
    },
    {
      "name": "Tómas Bent Magnússon",
      "position": "MED",
      "nationality": "ISL"
    },
    {
      "name": "Finlay Pollock",
      "position": "MED",
      "nationality": "SCO"
    },
    {
      "name": "Cláudio Braga",
      "position": "AV",
      "nationality": "POR"
    },
    {
      "name": "Calvin Miller",
      "position": "AV",
      "nationality": "SCO"
    },
    {
      "name": "Sabah Kerjota",
      "position": "AV",
      "nationality": "ALB"
    },
    {
      "name": "James Wilson",
      "position": "AV",
      "nationality": "SCO"
    },
    {
      "name": "Rogers Mato",
      "position": "AV",
      "nationality": "UGA"
    },
    {
      "name": "Sabri Guendouz",
      "position": "AV",
      "nationality": "FRA"
    }
  ]
}
];
