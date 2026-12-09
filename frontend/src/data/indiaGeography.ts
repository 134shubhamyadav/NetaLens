import { IndiaStateUT } from '@/types/politician';

/**
 * Comprehensive Pan-India Electoral & Administrative Geography Registry
 * Covers all 28 States and 8 Union Territories (36 total), their official capitals,
 * Parliament & Assembly seat allocations, major districts, cities, towns, and localities.
 */
export const INDIA_STATES_UTS: IndiaStateUT[] = [
  // =========================================================================
  // 28 STATES OF INDIA (ALPHABETICAL)
  // =========================================================================
  {
    code: 'AP',
    slug: 'andhra-pradesh',
    name: 'Andhra Pradesh',
    nativeName: 'ఆంధ్ర ప్రదేశ్',
    type: 'State',
    region: 'South',
    capital: 'Amaravati',
    lokSabhaSeats: 25,
    vidhanSabhaSeats: 175,
    rajyaSabhaSeats: 11,
    totalDistricts: 26,
    electorateEstimate: '4.14 Crore',
    majorLanguages: ['Telugu', 'Urdu', 'English'],
    districts: [
      {
        name: 'Visakhapatnam',
        headquarters: 'Visakhapatnam',
        majorCitiesAndPlaces: ['Visakhapatnam', 'Bheemunipatnam', 'Gajuwaka', 'MVP Colony', 'Madhurawada', 'Pendurthi'],
        lokSabhaSeats: ['Visakhapatnam', 'Anakapalli'],
        assemblySeatsSample: ['Visakhapatnam East', 'Visakhapatnam South', 'Visakhapatnam North', 'Gajuwaka', 'Bhimili']
      },
      {
        name: 'NTR (Vijayawada)',
        headquarters: 'Vijayawada',
        majorCitiesAndPlaces: ['Vijayawada', 'Ibrahimpatnam', 'Mylavaram', 'Nandigama', 'Jaggayyapeta', 'Tiruvuru'],
        lokSabhaSeats: ['Vijayawada'],
        assemblySeatsSample: ['Vijayawada West', 'Vijayawada Central', 'Vijayawada East', 'Mylavaram']
      },
      {
        name: 'Guntur',
        headquarters: 'Guntur',
        majorCitiesAndPlaces: ['Guntur', 'Amaravati', 'Mangalagiri', 'Tadepalli', 'Tenali', 'Ponnur'],
        lokSabhaSeats: ['Guntur'],
        assemblySeatsSample: ['Mangalagiri', 'Guntur West', 'Guntur East', 'Tenali', 'Tadikonda']
      },
      {
        name: 'Chittoor',
        headquarters: 'Chittoor',
        majorCitiesAndPlaces: ['Chittoor', 'Kuppam', 'Palamaner', 'Nagari', 'Punganur'],
        lokSabhaSeats: ['Chittoor'],
        assemblySeatsSample: ['Kuppam', 'Chittoor', 'Nagari', 'Palamaner']
      },
      {
        name: 'Kakinada',
        headquarters: 'Kakinada',
        majorCitiesAndPlaces: ['Kakinada', 'Pithapuram', 'Peddapuram', 'Samalkot', 'Tuni'],
        lokSabhaSeats: ['Kakinada'],
        assemblySeatsSample: ['Pithapuram', 'Kakinada City', 'Kakinada Rural', 'Peddapuram']
      },
      {
        name: 'YSR Kadapa',
        headquarters: 'Kadapa',
        majorCitiesAndPlaces: ['Kadapa', 'Pulivendula', 'Proddatur', 'Jammalamadugu', 'Badvel'],
        lokSabhaSeats: ['Kadapa'],
        assemblySeatsSample: ['Pulivendla', 'Kadapa', 'Proddatur', 'Kamalapuram']
      },
      {
        name: 'Srikakulam',
        headquarters: 'Srikakulam',
        majorCitiesAndPlaces: ['Srikakulam', 'Amadalavalasa', 'Tekkali', 'Palasa', 'Ichchapuram'],
        lokSabhaSeats: ['Srikakulam'],
        assemblySeatsSample: ['Srikakulam', 'Tekkali', 'Palasa', 'Narasannapeta']
      },
      {
        name: 'Tirupati',
        headquarters: 'Tirupati',
        majorCitiesAndPlaces: ['Tirupati', 'Chandragiri', 'Srikalahasti', 'Gudur', 'Sullurpeta'],
        lokSabhaSeats: ['Tirupati'],
        assemblySeatsSample: ['Tirupati', 'Chandragiri', 'Srikalahasti', 'Gudur']
      }
    ]
  },
  {
    code: 'AR',
    slug: 'arunachal-pradesh',
    name: 'Arunachal Pradesh',
    nativeName: 'अरुणाचल प्रदेश',
    type: 'State',
    region: 'Northeast',
    capital: 'Itanagar',
    lokSabhaSeats: 2,
    vidhanSabhaSeats: 60,
    rajyaSabhaSeats: 1,
    totalDistricts: 26,
    electorateEstimate: '8.92 Lakh',
    majorLanguages: ['English', 'Hindi', 'Nyishi', 'Adi', 'Monpa'],
    districts: [
      {
        name: 'Papum Pare',
        headquarters: 'Yupia',
        majorCitiesAndPlaces: ['Itanagar', 'Naharlagun', 'Doimukh', 'Banderdewa', 'Sagalee'],
        lokSabhaSeats: ['Arunachal West'],
        assemblySeatsSample: ['Itanagar', 'Doimukh', 'Sagalee']
      },
      {
        name: 'Tawang',
        headquarters: 'Tawang',
        majorCitiesAndPlaces: ['Tawang', 'Mukto', 'Lumla', 'Jang', 'Bumla'],
        lokSabhaSeats: ['Arunachal West'],
        assemblySeatsSample: ['Mukto', 'Tawang', 'Lumla']
      },
      {
        name: 'East Siang',
        headquarters: 'Pasighat',
        majorCitiesAndPlaces: ['Pasighat', 'Mebo', 'Ruksin', 'Sille-Oyan'],
        lokSabhaSeats: ['Arunachal East'],
        assemblySeatsSample: ['Pasighat East', 'Pasighat West', 'Mebo']
      },
      {
        name: 'Lower Subansiri',
        headquarters: 'Ziro',
        majorCitiesAndPlaces: ['Ziro', 'Hapoli', 'Yachuli', 'Yazali'],
        lokSabhaSeats: ['Arunachal West'],
        assemblySeatsSample: ['Ziro-Hapoli', 'Yachuli']
      }
    ]
  },
  {
    code: 'AS',
    slug: 'assam',
    name: 'Assam',
    nativeName: 'অসম',
    type: 'State',
    region: 'Northeast',
    capital: 'Dispur',
    lokSabhaSeats: 14,
    vidhanSabhaSeats: 126,
    rajyaSabhaSeats: 7,
    totalDistricts: 35,
    electorateEstimate: '2.45 Crore',
    majorLanguages: ['Assamese', 'Bengali', 'Bodo', 'Hindi'],
    districts: [
      {
        name: 'Kamrup Metropolitan',
        headquarters: 'Guwahati',
        majorCitiesAndPlaces: ['Guwahati', 'Dispur', 'Jalukbari', 'Paltan Bazar', 'Beltola', 'Chandrapur', 'Sonapur'],
        lokSabhaSeats: ['Guwahati'],
        assemblySeatsSample: ['Jalukbari', 'Dispur', 'Guwahati Central', 'New Guwahati']
      },
      {
        name: 'Dibrugarh',
        headquarters: 'Dibrugarh',
        majorCitiesAndPlaces: ['Dibrugarh', 'Naharkatia', 'Chabua', 'Moran', 'Duliajan'],
        lokSabhaSeats: ['Dibrugarh'],
        assemblySeatsSample: ['Dibrugarh', 'Chabua-Lahowal', 'Duliajan', 'Naharkatia']
      },
      {
        name: 'Jorhat',
        headquarters: 'Jorhat',
        majorCitiesAndPlaces: ['Jorhat', 'Titabar', 'Teok', 'Mariani', 'Majuli'],
        lokSabhaSeats: ['Jorhat'],
        assemblySeatsSample: ['Jorhat', 'Titabar', 'Mariani', 'Teok']
      },
      {
        name: 'Cachar',
        headquarters: 'Silchar',
        majorCitiesAndPlaces: ['Silchar', 'Lakhipur', 'Sonai', 'Udharbond', 'Borkhola'],
        lokSabhaSeats: ['Silchar'],
        assemblySeatsSample: ['Silchar', 'Sonai', 'Lakhipur', 'Udharbond']
      },
      {
        name: 'Nagaon',
        headquarters: 'Nagaon',
        majorCitiesAndPlaces: ['Nagaon', 'Kaliabor', 'Dhing', 'Raha', 'Samaguri'],
        lokSabhaSeats: ['Nagaon', 'Kaziranga'],
        assemblySeatsSample: ['Nagaon-Batadraba', 'Kaliabor', 'Raha', 'Samaguri']
      }
    ]
  },
  {
    code: 'BR',
    slug: 'bihar',
    name: 'Bihar',
    nativeName: 'बिहार',
    type: 'State',
    region: 'East',
    capital: 'Patna',
    lokSabhaSeats: 40,
    vidhanSabhaSeats: 243,
    rajyaSabhaSeats: 16,
    totalDistricts: 38,
    electorateEstimate: '7.72 Crore',
    majorLanguages: ['Hindi', 'Maithili', 'Bhojpuri', 'Magahi', 'Urdu'],
    districts: [
      {
        name: 'Patna',
        headquarters: 'Patna',
        majorCitiesAndPlaces: ['Patna', 'Danapur', 'Kankarbagh', 'Boring Road', 'Patna City', 'Barh', 'Mokama', 'Bihta'],
        lokSabhaSeats: ['Patna Sahib', 'Pataliputra'],
        assemblySeatsSample: ['Bankipur', 'Kumhrar', 'Digha', 'Danapur', 'Patna Sahib', 'Mokama']
      },
      {
        name: 'Vaishali',
        headquarters: 'Hajipur',
        majorCitiesAndPlaces: ['Hajipur', 'Raghopur', 'Lalganj', 'Mahnar', 'Mahua', 'Vaishali'],
        lokSabhaSeats: ['Hajipur', 'Vaishali'],
        assemblySeatsSample: ['Raghopur', 'Hajipur', 'Lalganj', 'Mahua']
      },
      {
        name: 'Gaya',
        headquarters: 'Gaya',
        majorCitiesAndPlaces: ['Gaya', 'Bodh Gaya', 'Sherghati', 'Tekari', 'Belaganj'],
        lokSabhaSeats: ['Gaya'],
        assemblySeatsSample: ['Gaya Town', 'Bodh Gaya', 'Belaganj', 'Sherghati']
      },
      {
        name: 'Muzaffarpur',
        headquarters: 'Muzaffarpur',
        majorCitiesAndPlaces: ['Muzaffarpur', 'Kanti', 'Motipur', 'Bochahan', 'Kurhani'],
        lokSabhaSeats: ['Muzaffarpur'],
        assemblySeatsSample: ['Muzaffarpur', 'Bochahan', 'Kurhani', 'Kanti']
      },
      {
        name: 'Bhagalpur',
        headquarters: 'Bhagalpur',
        majorCitiesAndPlaces: ['Bhagalpur', 'Sultanganj', 'Kahalgaon', 'Naugachhia', 'Nathnagar'],
        lokSabhaSeats: ['Bhagalpur'],
        assemblySeatsSample: ['Bhagalpur', 'Nathnagar', 'Kahalgaon', 'Sultanganj']
      },
      {
        name: 'Nalanda',
        headquarters: 'Bihar Sharif',
        majorCitiesAndPlaces: ['Bihar Sharif', 'Rajgir', 'Hilsa', 'Harnaut', 'Nalanda'],
        lokSabhaSeats: ['Nalanda'],
        assemblySeatsSample: ['Biharsharif', 'Nalanda', 'Rajgir', 'Harnaut']
      }
    ]
  },
  {
    code: 'CG',
    slug: 'chhattisgarh',
    name: 'Chhattisgarh',
    nativeName: 'छत्तीसगढ़',
    type: 'State',
    region: 'Central',
    capital: 'Raipur',
    lokSabhaSeats: 11,
    vidhanSabhaSeats: 90,
    rajyaSabhaSeats: 5,
    totalDistricts: 33,
    electorateEstimate: '2.06 Crore',
    majorLanguages: ['Hindi', 'Chhattisgarhi', 'Gondi'],
    districts: [
      {
        name: 'Raipur',
        headquarters: 'Raipur',
        majorCitiesAndPlaces: ['Raipur', 'Nava Raipur', 'Arang', 'Abhanpur', 'Tilda', 'Dharsiwa'],
        lokSabhaSeats: ['Raipur'],
        assemblySeatsSample: ['Raipur City South', 'Raipur City North', 'Raipur City West', 'Arang']
      },
      {
        name: 'Durg',
        headquarters: 'Durg',
        majorCitiesAndPlaces: ['Durg', 'Bhilai', 'Patan', 'Ahiwara', 'Dhamdha'],
        lokSabhaSeats: ['Durg'],
        assemblySeatsSample: ['Patan', 'Durg City', 'Bhilai Nagar', 'Vaishali Nagar']
      },
      {
        name: 'Jashpur',
        headquarters: 'Jashpur Nagar',
        majorCitiesAndPlaces: ['Jashpur Nagar', 'Kunkuri', 'Pathalgaon', 'Bagicha'],
        lokSabhaSeats: ['Raigarh'],
        assemblySeatsSample: ['Kunkuri', 'Jashpur', 'Pathalgaon']
      },
      {
        name: 'Bilaspur',
        headquarters: 'Bilaspur',
        majorCitiesAndPlaces: ['Bilaspur', 'Kota', 'Takhatpur', 'Beltara', 'Masturi'],
        lokSabhaSeats: ['Bilaspur'],
        assemblySeatsSample: ['Bilaspur', 'Beltara', 'Takhatpur', 'Kota']
      },
      {
        name: 'Bastar',
        headquarters: 'Jagdalpur',
        majorCitiesAndPlaces: ['Jagdalpur', 'Chitrakote', 'Bastar', 'Tokapal'],
        lokSabhaSeats: ['Bastar'],
        assemblySeatsSample: ['Jagdalpur', 'Bastar', 'Chitrakote']
      }
    ]
  },
  {
    code: 'GA',
    slug: 'goa',
    name: 'Goa',
    nativeName: 'गोवा',
    type: 'State',
    region: 'West',
    capital: 'Panaji',
    lokSabhaSeats: 2,
    vidhanSabhaSeats: 40,
    rajyaSabhaSeats: 1,
    totalDistricts: 2,
    electorateEstimate: '11.79 Lakh',
    majorLanguages: ['Konkani', 'Marathi', 'English'],
    districts: [
      {
        name: 'North Goa',
        headquarters: 'Panaji',
        majorCitiesAndPlaces: ['Panaji', 'Mapusa', 'Sanquelim', 'Calangute', 'Porvorim', 'Bicholim', 'Pernem', 'Valpoi'],
        lokSabhaSeats: ['North Goa'],
        assemblySeatsSample: ['Panaji', 'Sanquelim', 'Mapusa', 'Calangute', 'Porvorim']
      },
      {
        name: 'South Goa',
        headquarters: 'Margao',
        majorCitiesAndPlaces: ['Margao', 'Vasco da Gama', 'Ponda', 'Cuncolim', 'Quepem', 'Canacona'],
        lokSabhaSeats: ['South Goa'],
        assemblySeatsSample: ['Margao', 'Vasco-da-Gama', 'Ponda', 'Fatorda', 'Benaulim']
      }
    ]
  },
  {
    code: 'GJ',
    slug: 'gujarat',
    name: 'Gujarat',
    nativeName: 'ગુજરાત',
    type: 'State',
    region: 'West',
    capital: 'Gandhinagar',
    lokSabhaSeats: 26,
    vidhanSabhaSeats: 182,
    rajyaSabhaSeats: 11,
    totalDistricts: 33,
    electorateEstimate: '4.97 Crore',
    majorLanguages: ['Gujarati', 'Hindi', 'English'],
    districts: [
      {
        name: 'Gandhinagar',
        headquarters: 'Gandhinagar',
        majorCitiesAndPlaces: ['Gandhinagar', 'GIFT City', 'Kalol', 'Mansa', 'Dehgam', 'Sarkhej', 'Ghatlodia'],
        lokSabhaSeats: ['Gandhinagar'],
        assemblySeatsSample: ['Gandhinagar North', 'Gandhinagar South', 'Ghatlodia', 'Kalol', 'Vejalpur']
      },
      {
        name: 'Ahmedabad',
        headquarters: 'Ahmedabad',
        majorCitiesAndPlaces: ['Ahmedabad', 'Sabarmati', 'Ellisbridge', 'Navrangpura', 'Maninagar', 'Sanand', 'Dholka'],
        lokSabhaSeats: ['Ahmedabad East', 'Ahmedabad West'],
        assemblySeatsSample: ['Ellisbridge', 'Maninagar', 'Sabarmati', 'Naranpura', 'Nikol']
      },
      {
        name: 'Surat',
        headquarters: 'Surat',
        majorCitiesAndPlaces: ['Surat', 'Adajan', 'Katargam', 'Varachha', 'Udhna', 'Olpad', 'Bardoli'],
        lokSabhaSeats: ['Surat', 'Navsari', 'Bardoli'],
        assemblySeatsSample: ['Majura', 'Katargam', 'Varachha Road', 'Surat West', 'Chorasi']
      },
      {
        name: 'Vadodara',
        headquarters: 'Vadodara',
        majorCitiesAndPlaces: ['Vadodara', 'Alkapuri', 'Akota', 'Waghodia', 'Dabhoi', 'Padra'],
        lokSabhaSeats: ['Vadodara'],
        assemblySeatsSample: ['Sayajigunj', 'Akota', 'Raopura', 'Manjalpur']
      },
      {
        name: 'Rajkot',
        headquarters: 'Rajkot',
        majorCitiesAndPlaces: ['Rajkot', 'Gondal', 'Jetpur', 'Jasdan', 'Dhoraji'],
        lokSabhaSeats: ['Rajkot'],
        assemblySeatsSample: ['Rajkot West', 'Rajkot East', 'Rajkot South', 'Gondal']
      },
      {
        name: 'Navsari',
        headquarters: 'Navsari',
        majorCitiesAndPlaces: ['Navsari', 'Jalalpore', 'Gandevi', 'Bilimora', 'Chikhli'],
        lokSabhaSeats: ['Navsari'],
        assemblySeatsSample: ['Navsari', 'Jalalpore', 'Gandevi']
      }
    ]
  },
  {
    code: 'HR',
    slug: 'haryana',
    name: 'Haryana',
    nativeName: 'हरियाणा',
    type: 'State',
    region: 'North',
    capital: 'Chandigarh',
    lokSabhaSeats: 10,
    vidhanSabhaSeats: 90,
    rajyaSabhaSeats: 5,
    totalDistricts: 22,
    electorateEstimate: '2.03 Crore',
    majorLanguages: ['Hindi', 'Haryanvi', 'Punjabi'],
    districts: [
      {
        name: 'Gurugram',
        headquarters: 'Gurugram',
        majorCitiesAndPlaces: ['Gurugram', 'DLF Cyber City', 'Sohna', 'Manesar', 'Pataudi', 'Badshahpur'],
        lokSabhaSeats: ['Gurgaon'],
        assemblySeatsSample: ['Gurgaon', 'Badshahpur', 'Sohna', 'Pataudi']
      },
      {
        name: 'Faridabad',
        headquarters: 'Faridabad',
        majorCitiesAndPlaces: ['Faridabad', 'Ballabgarh', 'Badkhal', 'Tigaon', 'NIT Faridabad'],
        lokSabhaSeats: ['Faridabad'],
        assemblySeatsSample: ['Faridabad', 'Ballabgarh', 'Badkhal', 'Tigaon']
      },
      {
        name: 'Karnal',
        headquarters: 'Karnal',
        majorCitiesAndPlaces: ['Karnal', 'Gharaunda', 'Assandh', 'Indri', 'Nilokheri'],
        lokSabhaSeats: ['Karnal'],
        assemblySeatsSample: ['Karnal', 'Gharaunda', 'Assandh', 'Indri']
      },
      {
        name: 'Kurukshetra',
        headquarters: 'Thanesar',
        majorCitiesAndPlaces: ['Kurukshetra', 'Thanesar', 'Ladwa', 'Pehowa', 'Shahabad'],
        lokSabhaSeats: ['Kurukshetra'],
        assemblySeatsSample: ['Ladwa', 'Thanesar', 'Pehowa', 'Shahabad']
      },
      {
        name: 'Rohtak',
        headquarters: 'Rohtak',
        majorCitiesAndPlaces: ['Rohtak', 'Garhi Sampla', 'Kiloi', 'Meham', 'Kalanaur'],
        lokSabhaSeats: ['Rohtak'],
        assemblySeatsSample: ['Garhi Sampla-Kiloi', 'Rohtak', 'Meham', 'Kalanaur']
      }
    ]
  },
  {
    code: 'HP',
    slug: 'himachal-pradesh',
    name: 'Himachal Pradesh',
    nativeName: 'हिमाचल प्रदेश',
    type: 'State',
    region: 'North',
    capital: 'Shimla',
    lokSabhaSeats: 4,
    vidhanSabhaSeats: 68,
    rajyaSabhaSeats: 3,
    totalDistricts: 12,
    electorateEstimate: '56.45 Lakh',
    majorLanguages: ['Hindi', 'Pahari', 'Kangri', 'Punjabi'],
    districts: [
      {
        name: 'Shimla',
        headquarters: 'Shimla',
        majorCitiesAndPlaces: ['Shimla', 'Theog', 'Rohru', 'Rampur Bushahr', 'Kasumpti', 'Jubbal'],
        lokSabhaSeats: ['Shimla'],
        assemblySeatsSample: ['Shimla', 'Shimla Rural', 'Kasumpti', 'Theog', 'Rohru']
      },
      {
        name: 'Hamirpur',
        headquarters: 'Hamirpur',
        majorCitiesAndPlaces: ['Hamirpur', 'Nadaun', 'Sujanpur', 'Bhoranj', 'Barsar'],
        lokSabhaSeats: ['Hamirpur'],
        assemblySeatsSample: ['Nadaun', 'Hamirpur', 'Sujanpur', 'Barsar']
      },
      {
        name: 'Mandi',
        headquarters: 'Mandi',
        majorCitiesAndPlaces: ['Mandi', 'Sundernagar', 'Seraj', 'Jogindernagar', 'Karsog', 'Kullu', 'Manali'],
        lokSabhaSeats: ['Mandi'],
        assemblySeatsSample: ['Mandi', 'Seraj', 'Sundernagar', 'Nachan']
      },
      {
        name: 'Kangra',
        headquarters: 'Dharamshala',
        majorCitiesAndPlaces: ['Dharamshala', 'Palampur', 'Kangra', 'Nurpur', 'Dehra'],
        lokSabhaSeats: ['Kangra'],
        assemblySeatsSample: ['Dharamshala', 'Palampur', 'Kangra', 'Dehra']
      }
    ]
  },
  {
    code: 'JH',
    slug: 'jharkhand',
    name: 'Jharkhand',
    nativeName: 'झारखंड',
    type: 'State',
    region: 'East',
    capital: 'Ranchi',
    lokSabhaSeats: 14,
    vidhanSabhaSeats: 81,
    rajyaSabhaSeats: 6,
    totalDistricts: 24,
    electorateEstimate: '2.60 Crore',
    majorLanguages: ['Hindi', 'Santali', 'Nagpuri', 'Ho', 'Bengali'],
    districts: [
      {
        name: 'Ranchi',
        headquarters: 'Ranchi',
        majorCitiesAndPlaces: ['Ranchi', 'Hatia', 'Kanke', 'Khijri', 'Silli', 'Tamar', 'Bundu'],
        lokSabhaSeats: ['Ranchi'],
        assemblySeatsSample: ['Ranchi', 'Hatia', 'Kanke', 'Silli']
      },
      {
        name: 'East Singhbhum',
        headquarters: 'Jamshedpur',
        majorCitiesAndPlaces: ['Jamshedpur', 'Sakchi', 'Bistupur', 'Jugsalai', 'Ghatshila', 'Potka'],
        lokSabhaSeats: ['Jamshedpur'],
        assemblySeatsSample: ['Jamshedpur East', 'Jamshedpur West', 'Jugsalai', 'Ghatshila']
      },
      {
        name: 'Dhanbad',
        headquarters: 'Dhanbad',
        majorCitiesAndPlaces: ['Dhanbad', 'Jharia', 'Sindri', 'Nirsa', 'Baghmara'],
        lokSabhaSeats: ['Dhanbad'],
        assemblySeatsSample: ['Dhanbad', 'Jharia', 'Sindri', 'Nirsa']
      },
      {
        name: 'Sahibganj',
        headquarters: 'Sahibganj',
        majorCitiesAndPlaces: ['Sahibganj', 'Barhait', 'Rajmahal', 'Borio'],
        lokSabhaSeats: ['Rajmahal'],
        assemblySeatsSample: ['Barhait', 'Rajmahal', 'Borio']
      },
      {
        name: 'Giridih',
        headquarters: 'Giridih',
        majorCitiesAndPlaces: ['Giridih', 'Dhanwar', 'Dumri', 'Gandey', 'Jamua'],
        lokSabhaSeats: ['Giridih', 'Kodarma'],
        assemblySeatsSample: ['Dhanwar', 'Giridih', 'Gandey', 'Dumri']
      }
    ]
  },
  {
    code: 'KA',
    slug: 'karnataka',
    name: 'Karnataka',
    nativeName: 'ಕರ್ನಾಟಕ',
    type: 'State',
    region: 'South',
    capital: 'Bengaluru',
    lokSabhaSeats: 28,
    vidhanSabhaSeats: 224,
    rajyaSabhaSeats: 12,
    totalDistricts: 31,
    electorateEstimate: '5.47 Crore',
    majorLanguages: ['Kannada', 'English', 'Urdu', 'Telugu', 'Tamil'],
    districts: [
      {
        name: 'Bengaluru Urban',
        headquarters: 'Bengaluru',
        majorCitiesAndPlaces: ['Bengaluru', 'Jayanagar', 'Koramangala', 'Indiranagar', 'Whitefield', 'Malleshwaram', 'Basavanagudi', 'Yelahanka', 'Electronic City'],
        lokSabhaSeats: ['Bangalore South', 'Bangalore North', 'Bangalore Central', 'Bangalore Rural'],
        assemblySeatsSample: ['Jayanagar', 'Basavanagudi', 'Malleshwaram', 'B.T.M. Layout', 'Mahadevapura', 'Yelahanka']
      },
      {
        name: 'Mysuru',
        headquarters: 'Mysuru',
        majorCitiesAndPlaces: ['Mysuru', 'Varuna', 'Nanjangud', 'Chamundeshwari', 'Hunsur', 'T. Narasipura'],
        lokSabhaSeats: ['Mysore'],
        assemblySeatsSample: ['Varuna', 'Chamaraja', 'Krishnaraja', 'Narasimharaja', 'Chamundeshwari']
      },
      {
        name: 'Ramanagara',
        headquarters: 'Ramanagara',
        majorCitiesAndPlaces: ['Ramanagara', 'Kanakapura', 'Channapatna', 'Magadi', 'Bidadi'],
        lokSabhaSeats: ['Bangalore Rural'],
        assemblySeatsSample: ['Kanakapura', 'Ramanagaram', 'Channapatna', 'Magadi']
      },
      {
        name: 'Mandya',
        headquarters: 'Mandya',
        majorCitiesAndPlaces: ['Mandya', 'Maddur', 'Srirangapatna', 'Pandavapura', 'Nagamangala'],
        lokSabhaSeats: ['Mandya'],
        assemblySeatsSample: ['Mandya', 'Maddur', 'Srirangapatna', 'Melukote']
      },
      {
        name: 'Dharwad',
        headquarters: 'Dharwad',
        majorCitiesAndPlaces: ['Hubballi', 'Dharwad', 'Kalghatgi', 'Kundgol', 'Navalgund'],
        lokSabhaSeats: ['Dharwad'],
        assemblySeatsSample: ['Hubli-Dharwad Central', 'Hubli-Dharwad West', 'Dharwad']
      },
      {
        name: 'Kalaburagi',
        headquarters: 'Kalaburagi',
        majorCitiesAndPlaces: ['Kalaburagi', 'Chittapur', 'Sedam', 'Aland', 'Jewargi'],
        lokSabhaSeats: ['Gulbarga'],
        assemblySeatsSample: ['Gulbarga Uttar', 'Gulbarga Dakshin', 'Chittapur']
      },
      {
        name: 'Dakshina Kannada',
        headquarters: 'Mangaluru',
        majorCitiesAndPlaces: ['Mangaluru', 'Puttur', 'Bantwal', 'Moodabidri', 'Belthangady'],
        lokSabhaSeats: ['Dakshina Kannada'],
        assemblySeatsSample: ['Mangalore City South', 'Mangalore City North', 'Mangalore', 'Puttur']
      }
    ]
  },
  {
    code: 'KL',
    slug: 'kerala',
    name: 'Kerala',
    nativeName: 'കേരളം',
    type: 'State',
    region: 'South',
    capital: 'Thiruvananthapuram',
    lokSabhaSeats: 20,
    vidhanSabhaSeats: 140,
    rajyaSabhaSeats: 9,
    totalDistricts: 14,
    electorateEstimate: '2.77 Crore',
    majorLanguages: ['Malayalam', 'English', 'Tamil'],
    districts: [
      {
        name: 'Thiruvananthapuram',
        headquarters: 'Thiruvananthapuram',
        majorCitiesAndPlaces: ['Thiruvananthapuram', 'Kazhakootam', 'Kovalam', 'Nemom', 'Neyyattinkara', 'Varkala'],
        lokSabhaSeats: ['Thiruvananthapuram', 'Attingal'],
        assemblySeatsSample: ['Thiruvananthapuram', 'Kazhakootam', 'Vattiyoorkavu', 'Nemom', 'Kovalam']
      },
      {
        name: 'Ernakulam',
        headquarters: 'Kakkanad (Kochi)',
        majorCitiesAndPlaces: ['Kochi', 'Ernakulam', 'Aluva', 'Kakkanad', 'Fort Kochi', 'Thrippunithura', 'Perumbavoor'],
        lokSabhaSeats: ['Ernakulam', 'Chalakudy'],
        assemblySeatsSample: ['Ernakulam', 'Kochi', 'Thrikkakara', 'Aluva', 'Thrippunithura']
      },
      {
        name: 'Wayanad',
        headquarters: 'Kalpetta',
        majorCitiesAndPlaces: ['Kalpetta', 'Sulthan Bathery', 'Mananthavady', 'Vythiri', 'Nilambur'],
        lokSabhaSeats: ['Wayanad'],
        assemblySeatsSample: ['Kalpetta', 'Sulthan Bathery', 'Mananthavady']
      },
      {
        name: 'Kannur',
        headquarters: 'Kannur',
        majorCitiesAndPlaces: ['Kannur', 'Dharmadam', 'Thalassery', 'Payyanur', 'Mattannur'],
        lokSabhaSeats: ['Kannur'],
        assemblySeatsSample: ['Dharmadam', 'Kannur', 'Thalassery', 'Payyanur']
      },
      {
        name: 'Thrissur',
        headquarters: 'Thrissur',
        majorCitiesAndPlaces: ['Thrissur', 'Guruvayur', 'Irinjalakuda', 'Chalakkudy', 'Kodungallur'],
        lokSabhaSeats: ['Thrissur'],
        assemblySeatsSample: ['Thrissur', 'Guruvayur', 'Ollur', 'Irinjalakuda']
      },
      {
        name: 'Kozhikode',
        headquarters: 'Kozhikode',
        majorCitiesAndPlaces: ['Kozhikode', 'Beypore', 'Vadakara', 'Koyilandy', 'Feroke'],
        lokSabhaSeats: ['Kozhikode', 'Vadakara'],
        assemblySeatsSample: ['Kozhikode North', 'Kozhikode South', 'Beypore', 'Vadakara']
      }
    ]
  },
  {
    code: 'MP',
    slug: 'madhya-pradesh',
    name: 'Madhya Pradesh',
    nativeName: 'मध्य प्रदेश',
    type: 'State',
    region: 'Central',
    capital: 'Bhopal',
    lokSabhaSeats: 29,
    vidhanSabhaSeats: 230,
    rajyaSabhaSeats: 11,
    totalDistricts: 55,
    electorateEstimate: '5.64 Crore',
    majorLanguages: ['Hindi', 'Malwi', 'Bundeli', 'Bagheli'],
    districts: [
      {
        name: 'Bhopal',
        headquarters: 'Bhopal',
        majorCitiesAndPlaces: ['Bhopal', 'Arera Colony', 'Bairagarh', 'Govindpura', 'Kolar Road', 'Berasia'],
        lokSabhaSeats: ['Bhopal'],
        assemblySeatsSample: ['Bhopal Dakshin-Paschim', 'Bhopal Madhya', 'Govindpura', 'Huzur']
      },
      {
        name: 'Indore',
        headquarters: 'Indore',
        majorCitiesAndPlaces: ['Indore', 'Vijay Nagar', 'Rau', 'Mhow', 'Sanwer', 'Depalpur'],
        lokSabhaSeats: ['Indore'],
        assemblySeatsSample: ['Indore-1', 'Indore-2', 'Indore-3', 'Rau', 'Dr. Ambedkar Nagar-Mhow']
      },
      {
        name: 'Ujjain',
        headquarters: 'Ujjain',
        majorCitiesAndPlaces: ['Ujjain', 'Nagda', 'Mahidpur', 'Barnagar', 'Tarana', 'Khachrod'],
        lokSabhaSeats: ['Ujjain'],
        assemblySeatsSample: ['Ujjain Dakshin', 'Ujjain Uttar', 'Nagda-Khachrod', 'Barnagar']
      },
      {
        name: 'Vidisha',
        headquarters: 'Vidisha',
        majorCitiesAndPlaces: ['Vidisha', 'Budhni', 'Sanchi', 'Raisen', 'Basoda', 'Sironj'],
        lokSabhaSeats: ['Vidisha'],
        assemblySeatsSample: ['Vidisha', 'Budhni', 'Sanchi', 'Basoda']
      },
      {
        name: 'Guna & Gwalior',
        headquarters: 'Guna',
        majorCitiesAndPlaces: ['Guna', 'Shivpuri', 'Ashoknagar', 'Gwalior', 'Raghogarh'],
        lokSabhaSeats: ['Guna', 'Gwalior'],
        assemblySeatsSample: ['Guna', 'Shivpuri', 'Gwalior', 'Raghogarh']
      },
      {
        name: 'Chhindwara',
        headquarters: 'Chhindwara',
        majorCitiesAndPlaces: ['Chhindwara', 'Sausar', 'Pandhurna', 'Parasia', 'Amarwara'],
        lokSabhaSeats: ['Chhindwara'],
        assemblySeatsSample: ['Chhindwara', 'Sausar', 'Parasia', 'Amarwara']
      }
    ]
  },
  {
    code: 'MH',
    slug: 'maharashtra',
    name: 'Maharashtra',
    nativeName: 'महाराष्ट्र',
    type: 'State',
    region: 'West',
    capital: 'Mumbai',
    lokSabhaSeats: 48,
    vidhanSabhaSeats: 288,
    rajyaSabhaSeats: 19,
    totalDistricts: 36,
    electorateEstimate: '9.70 Crore',
    majorLanguages: ['Marathi', 'Hindi', 'English', 'Urdu'],
    districts: [
      {
        name: 'Mumbai City & Suburban',
        headquarters: 'Mumbai',
        majorCitiesAndPlaces: ['Colaba', 'Worli', 'Dadar', 'Bandra', 'Dharavi', 'Andheri', 'Borivali', 'Mulund', 'Ghatkopar', 'Kurla', 'Chembur', 'Malabar Hill'],
        lokSabhaSeats: ['Mumbai South', 'Mumbai South Central', 'Mumbai North Central', 'Mumbai North West', 'Mumbai North East', 'Mumbai North'],
        assemblySeatsSample: ['Worli', 'Colaba', 'Bandra East', 'Bandra West', 'Dharavi', 'Borivali', 'Andheri West']
      },
      {
        name: 'Thane',
        headquarters: 'Thane',
        majorCitiesAndPlaces: ['Thane', 'Kopri-Pachpakhadi', 'Kalyan', 'Dombivli', 'Mira-Bhayandar', 'Navi Mumbai', 'Bhiwandi', 'Ulhasnagar'],
        lokSabhaSeats: ['Thane', 'Kalyan', 'Bhiwandi'],
        assemblySeatsSample: ['Kopri-Pachpakhadi', 'Thane', 'Ovala-Majiwada', 'Airoli', 'Belapur']
      },
      {
        name: 'Pune',
        headquarters: 'Pune',
        majorCitiesAndPlaces: ['Pune', 'Baramati', 'Pimpri-Chinchwad', 'Kothrud', 'Shivajinagar', 'Hinjewadi', 'Hadapsar', 'Lonavala'],
        lokSabhaSeats: ['Pune', 'Baramati', 'Maval', 'Shirur'],
        assemblySeatsSample: ['Baramati', 'Kothrud', 'Kasba Peth', 'Shivajinagar', 'Hadapsar']
      },
      {
        name: 'Nagpur',
        headquarters: 'Nagpur',
        majorCitiesAndPlaces: ['Nagpur', 'Dharampeth', 'Sitabuldi', 'Kamptee', 'Hingna', 'Ramtek'],
        lokSabhaSeats: ['Nagpur', 'Ramtek'],
        assemblySeatsSample: ['Nagpur South West', 'Nagpur Central', 'Nagpur East', 'Kamthi']
      },
      {
        name: 'Nashik',
        headquarters: 'Nashik',
        majorCitiesAndPlaces: ['Nashik', 'Malegaon', 'Igatpuri', 'Trimbakeshwar', 'Sinnar', 'Panchavati'],
        lokSabhaSeats: ['Nashik', 'Dindori'],
        assemblySeatsSample: ['Nashik Central', 'Nashik East', 'Nashik West', 'Deolali']
      },
      {
        name: 'Chhatrapati Sambhajinagar (Aurangabad)',
        headquarters: 'Chhatrapati Sambhajinagar',
        majorCitiesAndPlaces: ['Chhatrapati Sambhajinagar', 'Paithan', 'Gangapur', 'Vaijapur', 'Kannad'],
        lokSabhaSeats: ['Aurangabad'],
        assemblySeatsSample: ['Aurangabad Central', 'Aurangabad East', 'Aurangabad West', 'Paithan']
      }
    ]
  },
  {
    code: 'MN',
    slug: 'manipur',
    name: 'Manipur',
    nativeName: 'মণিপুর',
    type: 'State',
    region: 'Northeast',
    capital: 'Imphal',
    lokSabhaSeats: 2,
    vidhanSabhaSeats: 60,
    rajyaSabhaSeats: 1,
    totalDistricts: 16,
    electorateEstimate: '20.26 Lakh',
    majorLanguages: ['Meiteilon (Manipuri)', 'English', 'Tangkhul', 'Thadou'],
    districts: [
      {
        name: 'Imphal East & West',
        headquarters: 'Imphal',
        majorCitiesAndPlaces: ['Imphal', 'Heingang', 'Lamphelpat', 'Porompat', 'Singjamei', 'Thangmeiband'],
        lokSabhaSeats: ['Inner Manipur'],
        assemblySeatsSample: ['Heingang', 'Thangmeiband', 'Singjamei', 'Patsoi']
      },
      {
        name: 'Thoubal',
        headquarters: 'Thoubal',
        majorCitiesAndPlaces: ['Thoubal', 'Lilong', 'Kakching', 'Wangjing'],
        lokSabhaSeats: ['Inner Manipur'],
        assemblySeatsSample: ['Thoubal', 'Khangabok', 'Lilong']
      },
      {
        name: 'Churachandpur & Ukhrul',
        headquarters: 'Churachandpur',
        majorCitiesAndPlaces: ['Churachandpur', 'Ukhrul', 'Senapati', 'Kangpokpi', 'Moreh'],
        lokSabhaSeats: ['Outer Manipur'],
        assemblySeatsSample: ['Churachandpur', 'Ukhrul', 'Saikul', 'Tengnoupal']
      }
    ]
  },
  {
    code: 'ML',
    slug: 'meghalaya',
    name: 'Meghalaya',
    nativeName: 'मेघालय',
    type: 'State',
    region: 'Northeast',
    capital: 'Shillong',
    lokSabhaSeats: 2,
    vidhanSabhaSeats: 60,
    rajyaSabhaSeats: 1,
    totalDistricts: 12,
    electorateEstimate: '22.26 Lakh',
    majorLanguages: ['English', 'Khasi', 'Garo', 'Jaintia'],
    districts: [
      {
        name: 'East Khasi Hills',
        headquarters: 'Shillong',
        majorCitiesAndPlaces: ['Shillong', 'Sohra (Cherrapunji)', 'Mawphlang', 'Laitumkhrah', 'Nongthymmai'],
        lokSabhaSeats: ['Shillong'],
        assemblySeatsSample: ['East Shillong', 'West Shillong', 'South Shillong', 'Sohra']
      },
      {
        name: 'West Garo Hills',
        headquarters: 'Tura',
        majorCitiesAndPlaces: ['Tura', 'South Tura', 'Phulbari', 'Dalu', 'Rongram'],
        lokSabhaSeats: ['Tura'],
        assemblySeatsSample: ['South Tura', 'North Tura', 'Phulbari', 'Gambegre']
      },
      {
        name: 'West Jaintia Hills',
        headquarters: 'Jowai',
        majorCitiesAndPlaces: ['Jowai', 'Nartiang', 'Dawki', 'Amlarem'],
        lokSabhaSeats: ['Shillong'],
        assemblySeatsSample: ['Jowai', 'Nartiang', 'Amlarem']
      }
    ]
  },
  {
    code: 'MZ',
    slug: 'mizoram',
    name: 'Mizoram',
    nativeName: 'मिज़ोरम',
    type: 'State',
    region: 'Northeast',
    capital: 'Aizawl',
    lokSabhaSeats: 1,
    vidhanSabhaSeats: 40,
    rajyaSabhaSeats: 1,
    totalDistricts: 11,
    electorateEstimate: '8.56 Lakh',
    majorLanguages: ['Mizo', 'English'],
    districts: [
      {
        name: 'Aizawl',
        headquarters: 'Aizawl',
        majorCitiesAndPlaces: ['Aizawl', 'Sairang', 'Durtlang', 'Zemabawk', 'Bawngkawn'],
        lokSabhaSeats: ['Mizoram'],
        assemblySeatsSample: ['Aizawl North-I', 'Aizawl East-I', 'Aizawl West-I', 'Aizawl South-I']
      },
      {
        name: 'Serchhip',
        headquarters: 'Serchhip',
        majorCitiesAndPlaces: ['Serchhip', 'Thenzawl', 'North Vanlaiphai'],
        lokSabhaSeats: ['Mizoram'],
        assemblySeatsSample: ['Serchhip', 'Tuikum', 'Hrangturzo']
      },
      {
        name: 'Lunglei',
        headquarters: 'Lunglei',
        majorCitiesAndPlaces: ['Lunglei', 'Hnahthial', 'Tlabung'],
        lokSabhaSeats: ['Mizoram'],
        assemblySeatsSample: ['Lunglei North', 'Lunglei East', 'Lunglei South']
      }
    ]
  },
  {
    code: 'NL',
    slug: 'nagaland',
    name: 'Nagaland',
    nativeName: 'नागालैंड',
    type: 'State',
    region: 'Northeast',
    capital: 'Kohima',
    lokSabhaSeats: 1,
    vidhanSabhaSeats: 60,
    rajyaSabhaSeats: 1,
    totalDistricts: 16,
    electorateEstimate: '13.25 Lakh',
    majorLanguages: ['English', 'Nagamese', 'Ao', 'Angami', 'Sema'],
    districts: [
      {
        name: 'Kohima',
        headquarters: 'Kohima',
        majorCitiesAndPlaces: ['Kohima', 'Chiephobozou', 'Jakhama', 'Khonoma', 'Kisama'],
        lokSabhaSeats: ['Nagaland'],
        assemblySeatsSample: ['Northern Angami-II', 'Kohima Town', 'Northern Angami-I', 'Southern Angami-I']
      },
      {
        name: 'Dimapur & Chümoukedima',
        headquarters: 'Dimapur',
        majorCitiesAndPlaces: ['Dimapur', 'Chümoukedima', 'Niuland', 'Medziphema'],
        lokSabhaSeats: ['Nagaland'],
        assemblySeatsSample: ['Dimapur-I', 'Dimapur-II', 'Dimapur-III', 'Ghaspani-I']
      },
      {
        name: 'Mokokchung',
        headquarters: 'Mokokchung',
        majorCitiesAndPlaces: ['Mokokchung', 'Tuli', 'Changtongya', 'Mangkolemba'],
        lokSabhaSeats: ['Nagaland'],
        assemblySeatsSample: ['Mokokchung Town', 'Aonglenden', 'Koridang']
      }
    ]
  },
  {
    code: 'OD',
    slug: 'odisha',
    name: 'Odisha',
    nativeName: 'ଓଡ଼ିଶା',
    type: 'State',
    region: 'East',
    capital: 'Bhubaneswar',
    lokSabhaSeats: 21,
    vidhanSabhaSeats: 147,
    rajyaSabhaSeats: 10,
    totalDistricts: 30,
    electorateEstimate: '3.36 Crore',
    majorLanguages: ['Odia', 'Hindi', 'Santali', 'English'],
    districts: [
      {
        name: 'Khordha (Bhubaneswar)',
        headquarters: 'Khordha',
        majorCitiesAndPlaces: ['Bhubaneswar', 'Khordha', 'Jatni', 'Patia', 'Saheed Nagar', 'Khandagiri'],
        lokSabhaSeats: ['Bhubaneswar'],
        assemblySeatsSample: ['Bhubaneswar Central', 'Bhubaneswar North', 'Ekamra-Bhubaneswar', 'Jatani']
      },
      {
        name: 'Cuttack',
        headquarters: 'Cuttack',
        majorCitiesAndPlaces: ['Cuttack', 'Choudwar', 'Barabati', 'Athagarh', 'Banki'],
        lokSabhaSeats: ['Cuttack'],
        assemblySeatsSample: ['Barabati-Cuttack', 'Choudwar-Cuttack', 'Cuttack Sadar']
      },
      {
        name: 'Kendujhar (Keonjhar)',
        headquarters: 'Kendujhar',
        majorCitiesAndPlaces: ['Keonjhar', 'Barbil', 'Joda', 'Anandapur', 'Champua'],
        lokSabhaSeats: ['Keonjhar'],
        assemblySeatsSample: ['Keonjhar', 'Champua', 'Patna', 'Telkoi']
      },
      {
        name: 'Ganjam',
        headquarters: 'Chhatrapur',
        majorCitiesAndPlaces: ['Berhampur', 'Hinjilicut', 'Chhatrapur', 'Aska', 'Gopalpur'],
        lokSabhaSeats: ['Berhampur', 'Aska'],
        assemblySeatsSample: ['Hinjili', 'Berhampur', 'Chhatrapur', 'Gopalpur']
      },
      {
        name: 'Sambalpur',
        headquarters: 'Sambalpur',
        majorCitiesAndPlaces: ['Sambalpur', 'Burla', 'Hirakud', 'Rengali', 'Kuchinda'],
        lokSabhaSeats: ['Sambalpur'],
        assemblySeatsSample: ['Sambalpur', 'Rengali', 'Kuchinda', 'Rairakhol']
      },
      {
        name: 'Puri',
        headquarters: 'Puri',
        majorCitiesAndPlaces: ['Puri', 'Konark', 'Pipili', 'Nimapada', 'Satyabadi'],
        lokSabhaSeats: ['Puri'],
        assemblySeatsSample: ['Puri', 'Pipili', 'Satyabadi', 'Nimapada']
      }
    ]
  },
  {
    code: 'PB',
    slug: 'punjab',
    name: 'Punjab',
    nativeName: 'ਪੰਜਾਬ',
    type: 'State',
    region: 'North',
    capital: 'Chandigarh',
    lokSabhaSeats: 13,
    vidhanSabhaSeats: 117,
    rajyaSabhaSeats: 7,
    totalDistricts: 23,
    electorateEstimate: '2.14 Crore',
    majorLanguages: ['Punjabi', 'Hindi', 'English'],
    districts: [
      {
        name: 'Amritsar',
        headquarters: 'Amritsar',
        majorCitiesAndPlaces: ['Amritsar', 'Ajnala', 'Attari', 'Majitha', 'Raja Sansi'],
        lokSabhaSeats: ['Amritsar'],
        assemblySeatsSample: ['Amritsar North', 'Amritsar East', 'Amritsar Central', 'Majitha']
      },
      {
        name: 'Ludhiana',
        headquarters: 'Ludhiana',
        majorCitiesAndPlaces: ['Ludhiana', 'Khanna', 'Jagraon', 'Samrala', 'Sahnewal', 'Model Town'],
        lokSabhaSeats: ['Ludhiana', 'Fatehgarh Sahib'],
        assemblySeatsSample: ['Ludhiana West', 'Ludhiana Central', 'Atam Nagar', 'Khanna']
      },
      {
        name: 'Jalandhar',
        headquarters: 'Jalandhar',
        majorCitiesAndPlaces: ['Jalandhar', 'Nakodar', 'Phillaur', 'Kartarpur', 'Adampur'],
        lokSabhaSeats: ['Jalandhar'],
        assemblySeatsSample: ['Jalandhar Central', 'Jalandhar Cantt', 'Jalandhar West', 'Nakodar']
      },
      {
        name: 'Sangrur',
        headquarters: 'Sangrur',
        majorCitiesAndPlaces: ['Sangrur', 'Dhuri', 'Sunam', 'Lehragaga', 'Dirba'],
        lokSabhaSeats: ['Sangrur'],
        assemblySeatsSample: ['Dhuri', 'Sangrur', 'Sunam', 'Dirba']
      },
      {
        name: 'Bathinda',
        headquarters: 'Bathinda',
        majorCitiesAndPlaces: ['Bathinda', 'Talwandi Sabo', 'Rampura Phul', 'Maur', 'Mansa'],
        lokSabhaSeats: ['Bathinda'],
        assemblySeatsSample: ['Bathinda Urban', 'Bathinda Rural', 'Talwandi Sabo', 'Rampura Phul']
      },
      {
        name: 'SAS Nagar (Mohali)',
        headquarters: 'Mohali',
        majorCitiesAndPlaces: ['Mohali', 'Kharar', 'Zirakpur', 'Dera Bassi', 'Kurali'],
        lokSabhaSeats: ['Anandpur Sahib', 'Patiala'],
        assemblySeatsSample: ['S.A.S. Nagar', 'Kharar', 'Dera Bassi']
      }
    ]
  },
  {
    code: 'RJ',
    slug: 'rajasthan',
    name: 'Rajasthan',
    nativeName: 'राजस्थान',
    type: 'State',
    region: 'North',
    capital: 'Jaipur',
    lokSabhaSeats: 25,
    vidhanSabhaSeats: 200,
    rajyaSabhaSeats: 10,
    totalDistricts: 41,
    electorateEstimate: '5.35 Crore',
    majorLanguages: ['Hindi', 'Rajasthani', 'Marwari', 'Mewari'],
    districts: [
      {
        name: 'Jaipur',
        headquarters: 'Jaipur',
        majorCitiesAndPlaces: ['Jaipur', 'Sanganer', 'Malviya Nagar', 'Mansarovar', 'Vaishali Nagar', 'Amber', 'Jhotwara', 'Civil Lines'],
        lokSabhaSeats: ['Jaipur', 'Jaipur Rural'],
        assemblySeatsSample: ['Sanganer', 'Civil Lines', 'Hawa Mahal', 'Vidhyadhar Nagar', 'Jhotwara']
      },
      {
        name: 'Jodhpur',
        headquarters: 'Jodhpur',
        majorCitiesAndPlaces: ['Jodhpur', 'Sardarpura', 'Soorsagar', 'Luni', 'Osian', 'Bilara'],
        lokSabhaSeats: ['Jodhpur'],
        assemblySeatsSample: ['Sardarpura', 'Jodhpur', 'Soorsagar', 'Luni']
      },
      {
        name: 'Kota',
        headquarters: 'Kota',
        majorCitiesAndPlaces: ['Kota', 'Ladpura', 'Ramganj Mandi', 'Sangod', 'Pipalda', 'Bundi'],
        lokSabhaSeats: ['Kota'],
        assemblySeatsSample: ['Kota South', 'Kota North', 'Ladpura', 'Ramganj Mandi']
      },
      {
        name: 'Udaipur',
        headquarters: 'Udaipur',
        majorCitiesAndPlaces: ['Udaipur', 'Mavli', 'Gogunda', 'Vallabhnagar', 'Salumbar'],
        lokSabhaSeats: ['Udaipur'],
        assemblySeatsSample: ['Udaipur', 'Udaipur Rural', 'Mavli', 'Gogunda']
      },
      {
        name: 'Tonk',
        headquarters: 'Tonk',
        majorCitiesAndPlaces: ['Tonk', 'Niwai', 'Deoli', 'Malpura', 'Uniara'],
        lokSabhaSeats: ['Tonk-Sawai Madhopur'],
        assemblySeatsSample: ['Tonk', 'Niwai', 'Deoli-Uniara', 'Malpura']
      },
      {
        name: 'Ajmer',
        headquarters: 'Ajmer',
        majorCitiesAndPlaces: ['Ajmer', 'Pushkar', 'Kishangarh', 'Beawar', 'Nasirabad'],
        lokSabhaSeats: ['Ajmer'],
        assemblySeatsSample: ['Ajmer North', 'Ajmer South', 'Pushkar', 'Kishangarh']
      }
    ]
  },
  {
    code: 'SK',
    slug: 'sikkim',
    name: 'Sikkim',
    nativeName: 'सिक्किम',
    type: 'State',
    region: 'Northeast',
    capital: 'Gangtok',
    lokSabhaSeats: 1,
    vidhanSabhaSeats: 32,
    rajyaSabhaSeats: 1,
    totalDistricts: 6,
    electorateEstimate: '4.64 Lakh',
    majorLanguages: ['Nepali', 'Sikkimese (Bhutia)', 'Lepcha', 'English'],
    districts: [
      {
        name: 'Gangtok',
        headquarters: 'Gangtok',
        majorCitiesAndPlaces: ['Gangtok', 'Tadong', 'Ranipool', 'Singtam', 'Rumtek'],
        lokSabhaSeats: ['Sikkim'],
        assemblySeatsSample: ['Gangtok', 'Upper Tadong', 'Arithang', 'Martam-Rumtek']
      },
      {
        name: 'Pakyong',
        headquarters: 'Pakyong',
        majorCitiesAndPlaces: ['Pakyong', 'Rhenock', 'Rangpo', 'Rongli'],
        lokSabhaSeats: ['Sikkim'],
        assemblySeatsSample: ['Rhenock', 'Chujachen', 'Gnathang-Machong']
      },
      {
        name: 'Namchi',
        headquarters: 'Namchi',
        majorCitiesAndPlaces: ['Namchi', 'Ravangla', 'Jorethang', 'Melli'],
        lokSabhaSeats: ['Sikkim'],
        assemblySeatsSample: ['Namchi-Singhithang', 'Poklok-Kamrang', 'Temi-Namphing']
      }
    ]
  },
  {
    code: 'TN',
    slug: 'tamil-nadu',
    name: 'Tamil Nadu',
    nativeName: 'தமிழ்நாடு',
    type: 'State',
    region: 'South',
    capital: 'Chennai',
    lokSabhaSeats: 39,
    vidhanSabhaSeats: 234,
    rajyaSabhaSeats: 18,
    totalDistricts: 38,
    electorateEstimate: '6.23 Crore',
    majorLanguages: ['Tamil', 'English'],
    districts: [
      {
        name: 'Chennai',
        headquarters: 'Chennai',
        majorCitiesAndPlaces: ['Chennai', 'Kolathur', 'Chepauk', 'Mylapore', 'T. Nagar', 'Adyar', 'Anna Nagar', 'Velachery', 'Royapuram'],
        lokSabhaSeats: ['Chennai Central', 'Chennai North', 'Chennai South'],
        assemblySeatsSample: ['Kolathur', 'Chepauk-Thiruvallikeni', 'Mylapore', 'Anna Nagar', 'Thousand Lights', 'Velachery']
      },
      {
        name: 'Coimbatore',
        headquarters: 'Coimbatore',
        majorCitiesAndPlaces: ['Coimbatore', 'RS Puram', 'Peelamedu', 'Pollachi', 'Mettupalayam', 'Sulur'],
        lokSabhaSeats: ['Coimbatore', 'Pollachi'],
        assemblySeatsSample: ['Coimbatore South', 'Coimbatore North', 'Singanallur', 'Pollachi']
      },
      {
        name: 'Madurai',
        headquarters: 'Madurai',
        majorCitiesAndPlaces: ['Madurai', 'Thiruparankundram', 'Melur', 'Usilampatti', 'Sholavandan'],
        lokSabhaSeats: ['Madurai'],
        assemblySeatsSample: ['Madurai Central', 'Madurai North', 'Madurai South', 'Thiruparankundram']
      },
      {
        name: 'Salem',
        headquarters: 'Salem',
        majorCitiesAndPlaces: ['Salem', 'Edappadi', 'Mettur', 'Attur', 'Omalur', 'Yercaud'],
        lokSabhaSeats: ['Salem'],
        assemblySeatsSample: ['Edappadi', 'Salem North', 'Salem South', 'Salem West']
      },
      {
        name: 'Thoothukkudi',
        headquarters: 'Thoothukkudi',
        majorCitiesAndPlaces: ['Thoothukkudi', 'Kovilpatti', 'Tiruchendur', 'Srivaikuntam', 'Ottapidaram'],
        lokSabhaSeats: ['Thoothukkudi'],
        assemblySeatsSample: ['Thoothukkudi', 'Tiruchendur', 'Kovilpatti', 'Srivaikuntam']
      },
      {
        name: 'Tiruchirappalli',
        headquarters: 'Tiruchirappalli',
        majorCitiesAndPlaces: ['Tiruchirappalli', 'Srirangam', 'Lalgudi', 'Manapparai', 'Thuraiyur'],
        lokSabhaSeats: ['Tiruchirappalli'],
        assemblySeatsSample: ['Tiruchirappalli West', 'Tiruchirappalli East', 'Srirangam']
      }
    ]
  },
  {
    code: 'TS',
    slug: 'telangana',
    name: 'Telangana',
    nativeName: 'తెలంగాణ',
    type: 'State',
    region: 'South',
    capital: 'Hyderabad',
    lokSabhaSeats: 17,
    vidhanSabhaSeats: 119,
    rajyaSabhaSeats: 7,
    totalDistricts: 33,
    electorateEstimate: '3.32 Crore',
    majorLanguages: ['Telugu', 'Urdu', 'English', 'Hindi'],
    districts: [
      {
        name: 'Hyderabad',
        headquarters: 'Hyderabad',
        majorCitiesAndPlaces: ['Hyderabad', 'Secunderabad', 'Charminar', 'Banjara Hills', 'Jubilee Hills', 'HITEC City', 'Begumpet', 'Amberpet'],
        lokSabhaSeats: ['Hyderabad', 'Secunderabad', 'Malkajgiri'],
        assemblySeatsSample: ['Chandrayangutta', 'Charminar', 'Jubilee Hills', 'Khairatabad', 'Secunderabad', 'Amberpet']
      },
      {
        name: 'Rangareddy & Medchal',
        headquarters: 'Kongara Kalan',
        majorCitiesAndPlaces: ['Gachibowli', 'Kukatpally', 'LB Nagar', 'Serilingampally', 'Shamshabad', 'Malkajgiri'],
        lokSabhaSeats: ['Chevella', 'Malkajgiri'],
        assemblySeatsSample: ['Serilingampally', 'Kukatpally', 'LB Nagar', 'Malkajgiri']
      },
      {
        name: 'Vikarabad',
        headquarters: 'Vikarabad',
        majorCitiesAndPlaces: ['Vikarabad', 'Kodangal', 'Tandur', 'Pargi'],
        lokSabhaSeats: ['Mahbubnagar', 'Chevella'],
        assemblySeatsSample: ['Kodangal', 'Vikarabad', 'Tandur', 'Pargi']
      },
      {
        name: 'Rajanna Sircilla',
        headquarters: 'Sircilla',
        majorCitiesAndPlaces: ['Sircilla', 'Vemulawada', 'Mustabad', 'Gambhiraopet'],
        lokSabhaSeats: ['Karimnagar'],
        assemblySeatsSample: ['Sircilla', 'Vemulawada']
      },
      {
        name: 'Warangal & Hanamkonda',
        headquarters: 'Warangal',
        majorCitiesAndPlaces: ['Warangal', 'Hanamkonda', 'Kazipet', 'Narsampet', 'Parkal'],
        lokSabhaSeats: ['Warangal'],
        assemblySeatsSample: ['Warangal West', 'Warangal East', 'Wardhannapet']
      }
    ]
  },
  {
    code: 'TR',
    slug: 'tripura',
    name: 'Tripura',
    nativeName: 'ত্রিপুরা',
    type: 'State',
    region: 'Northeast',
    capital: 'Agartala',
    lokSabhaSeats: 2,
    vidhanSabhaSeats: 60,
    rajyaSabhaSeats: 1,
    totalDistricts: 8,
    electorateEstimate: '28.60 Lakh',
    majorLanguages: ['Bengali', 'Kokborok', 'English'],
    districts: [
      {
        name: 'West Tripura',
        headquarters: 'Agartala',
        majorCitiesAndPlaces: ['Agartala', 'Town Bordowali', 'Banamalipur', 'Jirania', 'Mohanpur'],
        lokSabhaSeats: ['Tripura West'],
        assemblySeatsSample: ['Town Bordowali', 'Agartala', 'Banamalipur', 'Ramnagar']
      },
      {
        name: 'Gomati',
        headquarters: 'Udaipur',
        majorCitiesAndPlaces: ['Udaipur', 'Amarpur', 'Kakraban', 'Matabari'],
        lokSabhaSeats: ['Tripura West', 'Tripura East'],
        assemblySeatsSample: ['Matabari', 'Kakraban-Salgarh', 'Amarpur']
      },
      {
        name: 'North Tripura & Dhalai',
        headquarters: 'Dharmanagar',
        majorCitiesAndPlaces: ['Dharmanagar', 'Ambassa', 'Kanchanpur', 'Kailashahar'],
        lokSabhaSeats: ['Tripura East'],
        assemblySeatsSample: ['Dharmanagar', 'Ambassa', 'Kailashahar']
      }
    ]
  },
  {
    code: 'UP',
    slug: 'uttar-pradesh',
    name: 'Uttar Pradesh',
    nativeName: 'उत्तर प्रदेश',
    type: 'State',
    region: 'North',
    capital: 'Lucknow',
    lokSabhaSeats: 80,
    vidhanSabhaSeats: 403,
    rajyaSabhaSeats: 31,
    totalDistricts: 75,
    electorateEstimate: '15.34 Crore',
    majorLanguages: ['Hindi', 'Urdu', 'Awadhi', 'Bhojpuri', 'Braj'],
    districts: [
      {
        name: 'Varanasi',
        headquarters: 'Varanasi',
        majorCitiesAndPlaces: ['Varanasi', 'Kashi Vishwanath', 'Lanka', 'Sigra', 'Sarnath', 'Rohaniya', 'Sevapuri'],
        lokSabhaSeats: ['Varanasi'],
        assemblySeatsSample: ['Varanasi North', 'Varanasi South', 'Varanasi Cantt', 'Rohaniya', 'Sevapuri']
      },
      {
        name: 'Lucknow',
        headquarters: 'Lucknow',
        majorCitiesAndPlaces: ['Lucknow', 'Gomti Nagar', 'Hazratganj', 'Alambagh', 'Aminabad', 'Sarojini Nagar', 'Mohanlalganj'],
        lokSabhaSeats: ['Lucknow', 'Mohanlalganj'],
        assemblySeatsSample: ['Lucknow East', 'Lucknow Central', 'Lucknow West', 'Lucknow Cantt', 'Sarojini Nagar']
      },
      {
        name: 'Gorakhpur',
        headquarters: 'Gorakhpur',
        majorCitiesAndPlaces: ['Gorakhpur', 'Gorakhnath', 'Sahjanwa', 'Chauri Chaura', 'Pipraich', 'Campierganj'],
        lokSabhaSeats: ['Gorakhpur', 'Bansgaon'],
        assemblySeatsSample: ['Gorakhpur Urban', 'Gorakhpur Rural', 'Pipraich', 'Sahjanwa']
      },
      {
        name: 'Rae Bareli',
        headquarters: 'Rae Bareli',
        majorCitiesAndPlaces: ['Rae Bareli', 'Bachhrawan', 'Harchandpur', 'Sareni', 'Unchahar', 'Lalganj'],
        lokSabhaSeats: ['Rae Bareli'],
        assemblySeatsSample: ['Rae Bareli', 'Bachhrawan', 'Harchandpur', 'Unchahar']
      },
      {
        name: 'Kannauj & Mainpuri',
        headquarters: 'Kannauj',
        majorCitiesAndPlaces: ['Kannauj', 'Chhibramau', 'Tirwa', 'Mainpuri', 'Karhal', 'Saifai'],
        lokSabhaSeats: ['Kannauj', 'Mainpuri'],
        assemblySeatsSample: ['Kannauj', 'Chhibramau', 'Karhal', 'Mainpuri']
      },
      {
        name: 'Gautam Buddha Nagar & Ghaziabad',
        headquarters: 'Greater Noida',
        majorCitiesAndPlaces: ['Noida', 'Greater Noida', 'Jewar', 'Dadri', 'Ghaziabad', 'Indirapuram'],
        lokSabhaSeats: ['Gautam Buddha Nagar', 'Ghaziabad'],
        assemblySeatsSample: ['Noida', 'Dadri', 'Jewar', 'Ghaziabad', 'Sahibabad']
      },
      {
        name: 'Prayagraj & Ayodhya',
        headquarters: 'Prayagraj',
        majorCitiesAndPlaces: ['Prayagraj', 'Civil Lines', 'Phulpur', 'Ayodhya', 'Faizabad', 'Kanpur', 'Agra', 'Bijnor', 'Nagina'],
        lokSabhaSeats: ['Allahabad', 'Phulpur', 'Faizabad', 'Kanpur', 'Agra', 'Nagina'],
        assemblySeatsSample: ['Allahabad West', 'Allahabad North', 'Ayodhya', 'Nagina']
      }
    ]
  },
  {
    code: 'UK',
    slug: 'uttarakhand',
    name: 'Uttarakhand',
    nativeName: 'उत्तराखंड',
    type: 'State',
    region: 'North',
    capital: 'Dehradun (Winter) / Gairsain (Summer)',
    lokSabhaSeats: 5,
    vidhanSabhaSeats: 70,
    rajyaSabhaSeats: 3,
    totalDistricts: 13,
    electorateEstimate: '83.37 Lakh',
    majorLanguages: ['Hindi', 'Garhwali', 'Kumaoni', 'Sanskrit'],
    districts: [
      {
        name: 'Dehradun',
        headquarters: 'Dehradun',
        majorCitiesAndPlaces: ['Dehradun', 'Mussoorie', 'Rishikesh', 'Doiwala', 'Vikasnagar', 'Chakrata'],
        lokSabhaSeats: ['Tehri Garhwal', 'Haridwar'],
        assemblySeatsSample: ['Dehradun Cantt', 'Rajpur Road', 'Mussoorie', 'Rishikesh', 'Doiwala']
      },
      {
        name: 'Haridwar',
        headquarters: 'Haridwar',
        majorCitiesAndPlaces: ['Haridwar', 'Roorkee', 'BHEL Ranipur', 'Laksar', 'Manglaur'],
        lokSabhaSeats: ['Haridwar'],
        assemblySeatsSample: ['Haridwar', 'Roorkee', 'BHEL Ranipur', 'Jwalapur']
      },
      {
        name: 'Champawat & Nainital',
        headquarters: 'Champawat',
        majorCitiesAndPlaces: ['Champawat', 'Tanakpur', 'Lohaghat', 'Nainital', 'Haldwani', 'Kathgodam', 'Khatima'],
        lokSabhaSeats: ['Almora', 'Nainital-Udhamsingh Nagar'],
        assemblySeatsSample: ['Champawat', 'Nainital', 'Haldwani', 'Khatima']
      },
      {
        name: 'Pauri Garhwal',
        headquarters: 'Pauri',
        majorCitiesAndPlaces: ['Pauri', 'Srinagar Garhwal', 'Kotdwar', 'Lansdowne', 'Rudraprayag', 'Chamoli'],
        lokSabhaSeats: ['Garhwal'],
        assemblySeatsSample: ['Pauri', 'Srinagar', 'Kotdwar', 'Badrinath']
      }
    ]
  },
  {
    code: 'WB',
    slug: 'west-bengal',
    name: 'West Bengal',
    nativeName: 'পশ্চিমবঙ্গ',
    type: 'State',
    region: 'East',
    capital: 'Kolkata',
    lokSabhaSeats: 42,
    vidhanSabhaSeats: 294,
    rajyaSabhaSeats: 16,
    totalDistricts: 23,
    electorateEstimate: '7.61 Crore',
    majorLanguages: ['Bengali', 'Hindi', 'Nepali', 'Urdu', 'Santali'],
    districts: [
      {
        name: 'Kolkata',
        headquarters: 'Kolkata',
        majorCitiesAndPlaces: ['Kolkata', 'Bhabanipur', 'Park Street', 'Salt Lake', 'Ballygunge', 'Jadavpur', 'Behala', 'Shyambazar'],
        lokSabhaSeats: ['Kolkata Dakshin', 'Kolkata Uttar', 'Jadavpur'],
        assemblySeatsSample: ['Bhabanipur', 'Ballygunge', 'Rashbehari', 'Chowrangee', 'Jadavpur']
      },
      {
        name: 'South 24 Parganas',
        headquarters: 'Alipore',
        majorCitiesAndPlaces: ['Diamond Harbour', 'Budge Budge', 'Baruipur', 'Sonarpur', 'Kakdwip', 'Canning'],
        lokSabhaSeats: ['Diamond Harbour', 'Jaynagar', 'Mathurapur'],
        assemblySeatsSample: ['Diamond Harbour', 'Budge Budge', 'Sonarpur Dakshin', 'Falta']
      },
      {
        name: 'Purba Medinipur',
        headquarters: 'Tamluk',
        majorCitiesAndPlaces: ['Nandigram', 'Tamluk', 'Haldia', 'Contai (Kanthi)', 'Digha'],
        lokSabhaSeats: ['Tamluk', 'Kanthi'],
        assemblySeatsSample: ['Nandigram', 'Tamluk', 'Haldia', 'Kanthi Dakshin']
      },
      {
        name: 'Nadia',
        headquarters: 'Krishnanagar',
        majorCitiesAndPlaces: ['Krishnanagar', 'Nabadwip', 'Kalyani', 'Ranaghat', 'Santipur'],
        lokSabhaSeats: ['Krishnanagar', 'Ranaghat'],
        assemblySeatsSample: ['Krishnanagar Uttar', 'Krishnanagar Dakshin', 'Nabadwip', 'Kalyani']
      },
      {
        name: 'Darjeeling & Siliguri',
        headquarters: 'Darjeeling',
        majorCitiesAndPlaces: ['Darjeeling', 'Siliguri', 'Kurseong', 'Kalimpong', 'Mirik'],
        lokSabhaSeats: ['Darjeeling'],
        assemblySeatsSample: ['Darjeeling', 'Siliguri', 'Kurseong', 'Matigara-Naxalbari']
      },
      {
        name: 'Howrah & Hooghly',
        headquarters: 'Howrah',
        majorCitiesAndPlaces: ['Howrah', 'Shibpur', 'Bally', 'Serampore', 'Chandannagar', 'Chinsurah'],
        lokSabhaSeats: ['Howrah', 'Serampore', 'Hooghly'],
        assemblySeatsSample: ['Howrah Madhya', 'Shibpur', 'Serampore', 'Chunchura']
      }
    ]
  },

  // =========================================================================
  // 8 UNION TERRITORIES OF INDIA
  // =========================================================================
  {
    code: 'AN',
    slug: 'andaman-and-nicobar-islands',
    name: 'Andaman and Nicobar Islands',
    nativeName: 'अंडमान और निकोबार द्वीप समूह',
    type: 'Union Territory',
    region: 'Islands',
    capital: 'Sri Vijaya Puram (Port Blair)',
    lokSabhaSeats: 1,
    vidhanSabhaSeats: 0,
    rajyaSabhaSeats: 0,
    totalDistricts: 3,
    electorateEstimate: '3.15 Lakh',
    majorLanguages: ['Hindi', 'Bengali', 'Tamil', 'Telugu', 'English'],
    districts: [
      {
        name: 'South Andaman',
        headquarters: 'Sri Vijaya Puram (Port Blair)',
        majorCitiesAndPlaces: ['Sri Vijaya Puram (Port Blair)', 'Swaraj Dweep (Havelock)', 'Shaheed Dweep (Neil)', 'Ferrargunj', 'Bambooflat'],
        lokSabhaSeats: ['Andaman and Nicobar Islands'],
        assemblySeatsSample: ['Port Blair Municipal Council']
      },
      {
        name: 'North and Middle Andaman',
        headquarters: 'Mayabunder',
        majorCitiesAndPlaces: ['Mayabunder', 'Diglipur', 'Rangat', 'Baratang'],
        lokSabhaSeats: ['Andaman and Nicobar Islands'],
        assemblySeatsSample: ['Zilla Parishad North & Middle Andaman']
      },
      {
        name: 'Nicobar',
        headquarters: 'Car Nicobar',
        majorCitiesAndPlaces: ['Car Nicobar', 'Campbell Bay', 'Nancowry', 'Great Nicobar'],
        lokSabhaSeats: ['Andaman and Nicobar Islands'],
        assemblySeatsSample: ['Tribal Council Nicobar']
      }
    ]
  },
  {
    code: 'CH',
    slug: 'chandigarh',
    name: 'Chandigarh',
    nativeName: 'चंडीगढ़ / ਚੰਡੀਗੜ੍ਹ',
    type: 'Union Territory',
    region: 'North',
    capital: 'Chandigarh',
    lokSabhaSeats: 1,
    vidhanSabhaSeats: 0,
    rajyaSabhaSeats: 0,
    totalDistricts: 1,
    electorateEstimate: '6.59 Lakh',
    majorLanguages: ['Hindi', 'Punjabi', 'English'],
    districts: [
      {
        name: 'Chandigarh',
        headquarters: 'Chandigarh',
        majorCitiesAndPlaces: ['Sector 17', 'Sector 22', 'Sector 35', 'Manimajra', 'Dhanas', 'Burail', 'Hallomajra', 'Industrial Area'],
        lokSabhaSeats: ['Chandigarh'],
        assemblySeatsSample: ['Municipal Corporation Chandigarh (35 Wards)']
      }
    ]
  },
  {
    code: 'DN',
    slug: 'dadra-and-nagar-haveli-and-daman-and-diu',
    name: 'Dadra and Nagar Haveli and Daman and Diu',
    nativeName: 'दादरा और नगर हवेली और दमन और दीव',
    type: 'Union Territory',
    region: 'West',
    capital: 'Daman',
    lokSabhaSeats: 2,
    vidhanSabhaSeats: 0,
    rajyaSabhaSeats: 0,
    totalDistricts: 3,
    electorateEstimate: '4.17 Lakh',
    majorLanguages: ['Gujarati', 'Hindi', 'Marathi', 'Konkani'],
    districts: [
      {
        name: 'Dadra and Nagar Haveli',
        headquarters: 'Silvassa',
        majorCitiesAndPlaces: ['Silvassa', 'Naroli', 'Khanvel', 'Amli', 'Rakholi', 'Dadra'],
        lokSabhaSeats: ['Dadra and Nagar Haveli'],
        assemblySeatsSample: ['Silvassa Municipal Council']
      },
      {
        name: 'Daman',
        headquarters: 'Daman',
        majorCitiesAndPlaces: ['Moti Daman', 'Nani Daman', 'Devka', 'Bhimpore', 'Kachigam'],
        lokSabhaSeats: ['Daman and Diu'],
        assemblySeatsSample: ['Daman Municipal Council']
      },
      {
        name: 'Diu',
        headquarters: 'Diu',
        majorCitiesAndPlaces: ['Diu Town', 'Ghoghla', 'Nagoa', 'Vanakbara'],
        lokSabhaSeats: ['Daman and Diu'],
        assemblySeatsSample: ['Diu Municipal Council']
      }
    ]
  },
  {
    code: 'DL',
    slug: 'delhi',
    name: 'Delhi (NCT)',
    nativeName: 'दिल्ली',
    type: 'Union Territory',
    region: 'North',
    capital: 'New Delhi',
    lokSabhaSeats: 7,
    vidhanSabhaSeats: 70,
    rajyaSabhaSeats: 3,
    totalDistricts: 11,
    electorateEstimate: '1.52 Crore',
    majorLanguages: ['Hindi', 'English', 'Punjabi', 'Urdu'],
    districts: [
      {
        name: 'New Delhi',
        headquarters: 'Connaught Place',
        majorCitiesAndPlaces: ['New Delhi', 'Connaught Place', 'Chanakyapuri', 'Vasant Vihar', 'R.K. Puram', 'Delhi Cantt', 'Karol Bagh'],
        lokSabhaSeats: ['New Delhi'],
        assemblySeatsSample: ['New Delhi', 'R.K. Puram', 'Greater Kailash', 'Malviya Nagar', 'Delhi Cantt']
      },
      {
        name: 'South & South East Delhi',
        headquarters: 'Saket',
        majorCitiesAndPlaces: ['Kalkaji', 'Hauz Khas', 'Saket', 'Okhla', 'Mehrauli', 'Lajpat Nagar', 'Sangam Vihar'],
        lokSabhaSeats: ['South Delhi', 'East Delhi'],
        assemblySeatsSample: ['Kalkaji', 'Okhla', 'Mehrauli', 'Chhatarpur', 'Tughlakabad']
      },
      {
        name: 'North West & North Delhi',
        headquarters: 'Kanjhawala',
        majorCitiesAndPlaces: ['Shalimar Bagh', 'Rohini', 'Pitampura', 'Model Town', 'Civil Lines', 'Chandni Chowk', 'Narela'],
        lokSabhaSeats: ['North West Delhi', 'Chandni Chowk'],
        assemblySeatsSample: ['Shalimar Bagh', 'Rohini', 'Chandni Chowk', 'Model Town', 'Wazirpur']
      },
      {
        name: 'North East & East Delhi',
        headquarters: 'Nand Nagri',
        majorCitiesAndPlaces: ['Shahdara', 'Laxmi Nagar', 'Mayur Vihar', 'Patparganj', 'Seelampur', 'Karawal Nagar', 'Dwarka'],
        lokSabhaSeats: ['North East Delhi', 'East Delhi', 'West Delhi'],
        assemblySeatsSample: ['Patparganj', 'Laxmi Nagar', 'Shahdara', 'Karawal Nagar', 'Dwarka']
      }
    ]
  },
  {
    code: 'JK',
    slug: 'jammu-and-kashmir',
    name: 'Jammu and Kashmir',
    nativeName: 'जम्मू और कश्मीर / جموں و کشمیر',
    type: 'Union Territory',
    region: 'North',
    capital: 'Srinagar (Summer) / Jammu (Winter)',
    lokSabhaSeats: 5,
    vidhanSabhaSeats: 90,
    rajyaSabhaSeats: 4,
    totalDistricts: 20,
    electorateEstimate: '87.09 Lakh',
    majorLanguages: ['Kashmiri', 'Dogri', 'Urdu', 'Hindi', 'English'],
    districts: [
      {
        name: 'Srinagar & Ganderbal',
        headquarters: 'Srinagar',
        majorCitiesAndPlaces: ['Srinagar', 'Lal Chowk', 'Hazratbal', 'Ganderbal', 'Sonamarg', 'Budgam'],
        lokSabhaSeats: ['Srinagar'],
        assemblySeatsSample: ['Ganderbal', 'Budgam', 'Hazratbal', 'Lal Chowk', 'Habba Kadal']
      },
      {
        name: 'Jammu & Udhampur',
        headquarters: 'Jammu',
        majorCitiesAndPlaces: ['Jammu', 'Gandhi Nagar', 'Udhampur', 'Katra', 'Kathua', 'Samba', 'Akhnoor'],
        lokSabhaSeats: ['Jammu', 'Udhampur'],
        assemblySeatsSample: ['Jammu East', 'Jammu West', 'Udhampur West', 'Nagrota', 'Kathua']
      },
      {
        name: 'Anantnag & Baramulla',
        headquarters: 'Anantnag',
        majorCitiesAndPlaces: ['Anantnag', 'Pahalgam', 'Bijbehara', 'Baramulla', 'Sopore', 'Gulmarg', 'Rajouri', 'Poonch'],
        lokSabhaSeats: ['Anantnag-Rajouri', 'Baramulla'],
        assemblySeatsSample: ['Anantnag', 'Srigufwara-Bijbehara', 'Baramulla', 'Sopore']
      }
    ]
  },
  {
    code: 'LA',
    slug: 'ladakh',
    name: 'Ladakh',
    nativeName: 'लद्दाख / ལ་དྭགས',
    type: 'Union Territory',
    region: 'North',
    capital: 'Leh',
    lokSabhaSeats: 1,
    vidhanSabhaSeats: 0,
    rajyaSabhaSeats: 0,
    totalDistricts: 2,
    electorateEstimate: '1.85 Lakh',
    majorLanguages: ['Ladakhi (Bhoti)', 'Purgi', 'Hindi', 'Urdu', 'English'],
    districts: [
      {
        name: 'Leh',
        headquarters: 'Leh',
        majorCitiesAndPlaces: ['Leh', 'Nubra (Diskit)', 'Pangong', 'Nyoma', 'Khaltse', 'Chuchot'],
        lokSabhaSeats: ['Ladakh'],
        assemblySeatsSample: ['LAHDC Leh (26 Elected Councillors)']
      },
      {
        name: 'Kargil',
        headquarters: 'Kargil',
        majorCitiesAndPlaces: ['Kargil', 'Drass', 'Zanskar (Padum)', 'Sankoo', 'Shakar Chiktan'],
        lokSabhaSeats: ['Ladakh'],
        assemblySeatsSample: ['LAHDC Kargil (26 Elected Councillors)']
      }
    ]
  },
  {
    code: 'LD',
    slug: 'lakshadweep',
    name: 'Lakshadweep',
    nativeName: 'ലക്ഷദ്വീപ്',
    type: 'Union Territory',
    region: 'Islands',
    capital: 'Kavaratti',
    lokSabhaSeats: 1,
    vidhanSabhaSeats: 0,
    rajyaSabhaSeats: 0,
    totalDistricts: 1,
    electorateEstimate: '57,784',
    majorLanguages: ['Malayalam', 'Jazari', 'Mahl', 'English'],
    districts: [
      {
        name: 'Lakshadweep',
        headquarters: 'Kavaratti',
        majorCitiesAndPlaces: ['Kavaratti', 'Agatti', 'Minicoy', 'Andrott', 'Amini', 'Kalpeni', 'Kadmat', 'Kiltan', 'Chetlat', 'Bitra'],
        lokSabhaSeats: ['Lakshadweep'],
        assemblySeatsSample: ['District Panchayat Lakshadweep (10 Island Panchayats)']
      }
    ]
  },
  {
    code: 'PY',
    slug: 'puducherry',
    name: 'Puducherry',
    nativeName: 'புதுச்சேரி',
    type: 'Union Territory',
    region: 'South',
    capital: 'Puducherry',
    lokSabhaSeats: 1,
    vidhanSabhaSeats: 30,
    rajyaSabhaSeats: 1,
    totalDistricts: 4,
    electorateEstimate: '10.23 Lakh',
    majorLanguages: ['Tamil', 'Telugu', 'Malayalam', 'French', 'English'],
    districts: [
      {
        name: 'Puducherry',
        headquarters: 'Puducherry',
        majorCitiesAndPlaces: ['Puducherry', 'White Town', 'Thattanchavady', 'Oulgaret', 'Ariyankuppam', 'Villianur', 'Bahour'],
        lokSabhaSeats: ['Puducherry'],
        assemblySeatsSample: ['Thattanchavady', 'Raj Bhavan', 'Oulgaret', 'Lawspet', 'Villianur']
      },
      {
        name: 'Karaikal',
        headquarters: 'Karaikal',
        majorCitiesAndPlaces: ['Karaikal', 'Thirunallar', 'Neravy', 'Nedungadu'],
        lokSabhaSeats: ['Puducherry'],
        assemblySeatsSample: ['Karaikal North', 'Karaikal South', 'Thirunallar']
      },
      {
        name: 'Mahe & Yanam',
        headquarters: 'Mahe / Yanam',
        majorCitiesAndPlaces: ['Mahe', 'Palloor', 'Yanam', 'Darialatippa'],
        lokSabhaSeats: ['Puducherry'],
        assemblySeatsSample: ['Mahe', 'Yanam']
      }
    ]
  }
];

export const TOTAL_INDIA_STATES = INDIA_STATES_UTS.filter(s => s.type === 'State').length; // 28
export const TOTAL_INDIA_UTS = INDIA_STATES_UTS.filter(s => s.type === 'Union Territory').length; // 8

export function getAllDistrictsCount(): number {
  return INDIA_STATES_UTS.reduce((sum, s) => sum + s.totalDistricts, 0);
}

export function getIndexedPlacesCount(): number {
  return INDIA_STATES_UTS.reduce(
    (sum, s) => sum + s.districts.reduce((dSum, d) => dSum + d.majorCitiesAndPlaces.length, 0),
    0
  );
}

export function findStateByNameOrSlug(query: string): IndiaStateUT | undefined {
  const q = query.toLowerCase().trim();
  return INDIA_STATES_UTS.find(
    s =>
      s.slug === q ||
      s.code.toLowerCase() === q ||
      s.name.toLowerCase() === q ||
      s.name.toLowerCase().includes(q)
  );
}
