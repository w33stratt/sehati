export interface DockInfoConfig {
  key: string;
  label: string;
  placeholder: string;
  isString: boolean;
  multiple: boolean;
  required: boolean;
  isNegative?: boolean;
}

export function getDockInfoConfigs(): DockInfoConfig[] {
  return [
    {
      key: 'size',
      label: 'ukuran (m/㎡)',
      placeholder: '(…. x ….) m2 atau ….. unit @ (…. x ….) m2 atau …… m',
      isString: true,
      required: false,
      multiple: true,
    },
    {
      key: 'construction',
      label: 'konstruksi',
      placeholder: '',
      isString: true,
      required: false,
      multiple: true,
    },
    {
      key: 'depth',
      label: 'kedalaman (m LWS)',
      placeholder: '100',
      isString: false,
      required: false,
      multiple: false,
      isNegative: true,
    },
    {
      key: 'allocation',
      label: 'peruntukan',
      placeholder: '',
      isString: true,
      required: false,
      multiple: true,
    },
    {
      key: 'max_vessel_size',
      label: 'ukuran kapal maksimum (DWT)',
      placeholder: '100',
      isString: false,
      required: false,
      multiple: false,
    },
    {
      key: 'platform',
      label: 'platform (㎡)',
      placeholder: '130x50',
      isString: true,
      required: false,
      multiple: true,
    },
    {
      key: 'trestle',
      label: 'trestle (m/㎡)',
      placeholder: '(…. x ….) m2 atau ….. unit @ (…. x ….) m2 atau …… m',
      isString: true,
      required: false,
      multiple: true,
    },
    {
      key: 'breasting_dolphin',
      label: 'breasting dolphin (m/㎡)',
      placeholder: '(…. x ….) m2 atau ….. unit @ (…. x ….) m2 atau …… m',
      isString: true,
      required: false,
      multiple: true,
    },
    {
      key: 'mooring_dolphin',
      label: 'mooring dolphin (m/㎡)',
      placeholder: '(…. x ….) m2 atau ….. unit @ (…. x ….) m2 atau …… m',
      isString: true,
      required: false,
      multiple: true,
    },
    {
      key: 'catwalk',
      label: 'catwalk (m/㎡)',
      placeholder: '(…. x ….) m2 atau ….. unit @ (…. x ….) m2 atau …… m',
      isString: true,
      required: false,
      multiple: true,
    },
    {
      key: 'steel_bolder',
      label: 'steel bolder (m/㎡)',
      placeholder: '(…. x ….) m2 atau ….. unit @ (…. x ….) m2 atau …… m',
      isString: true,
      required: false,
      multiple: true,
    },
    {
      key: 'rubber_fender',
      label: 'rubber fender (m/㎡)',
      placeholder: '(…. x ….) m2 atau ….. unit @ (…. x ….) m2 atau …… m',
      isString: true,
      required: false,
      multiple: true,
    },
    {
      key: 'diameter',
      label: 'diameter (m)',
      placeholder: '',
      isString: false,
      required: false,
      multiple: false,
    },
    {
      key: 'chain_table_diameter',
      label: 'chain table diameter (m/㎡)',
      placeholder: '(…. x ….) m2 atau ….. unit @ (…. x ….) m2 atau …… m',
      isString: true,
      required: false,
      multiple: true,
    },
    {
      key: 'jetty_head',
      label: 'jetty head (㎡)',
      placeholder: '130x50',
      isString: true,
      required: false,
      multiple: true,
    },
    {
      key: 'height',
      label: 'tinggi (m)',
      placeholder: '',
      isString: false,
      required: false,
      multiple: true,
    },
    {
      key: 'width',
      label: 'lebar (m)',
      placeholder: '',
      isString: true,
      required: false,
      multiple: true,
    },
    {
      key: 'loa',
      label: 'LOA (m)',
      placeholder: '',
      isString: false,
      required: false,
      multiple: true,
    },
    {
      key: 'draft',
      label: 'draft (m)',
      placeholder: '',
      isString: false,
      required: false,
      multiple: true,
    },
    {
      key: 'quantity',
      label: 'jumlah',
      placeholder: '',
      isString: false,
      required: false,
      multiple: true,
    },
    {
      key: 'leg_anchor_chain',
      label: 'leg anchor chain (m/㎡)',
      placeholder: '(…. x ….) m2 atau ….. unit @ (…. x ….) m2 atau …… m',
      isString: true,
      required: false,
      multiple: true,
    },
    {
      key: 'causeway',
      label: 'causeway (㎡)',
      placeholder: '130x50',
      isString: true,
      required: false,
      multiple: true,
    },
    {
      key: 'tower_yoke_mooring',
      label: 'tower yoke mooring (㎡)',
      placeholder: '130x50',
      isString: true,
      required: false,
      multiple: true,
    },
    {
      key: 'buoy_mooring',
      label: 'buoy mooring',
      placeholder: '…… unit @ diameter ….',
      isString: true,
      required: false,
      multiple: true,
    },
    {
      key: 'point_mooring',
      label: 'poin mooring',
      placeholder: '…… unit @ diameter ….',
      isString: true,
      required: false,
      multiple: true,
    },
  ];
}

export function getDockInfoDict(): { [key: string]: DockInfoConfig } {
  let configs = getDockInfoConfigs();
  return Object.fromEntries(configs.map((c) => [c.key, c]));
}
