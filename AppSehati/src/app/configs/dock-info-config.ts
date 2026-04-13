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
    { key: 'size', label: 'ukuran (㎡)', placeholder: '130x50', isString: true, required: true, multiple: true },
    { key: 'construction', label: 'konstruksi', placeholder: '', isString: true, required: true, multiple: true },
    { key: 'depth', label: 'kedalaman (m LWS)', placeholder: '100', isString: false, required: true, multiple: false, isNegative: true },
    { key: 'allocation', label: 'peruntukan', placeholder: '', isString: true, required: true, multiple: true },
    { key: 'max_vessel_size', label: 'ukuran kapal maksimum (DWT)', placeholder: '100', isString: false, required: true, multiple: false },
    { key: 'platform', label: 'platform', placeholder: '', isString: true, required: false, multiple: true },
    { key: 'trestle', label: 'trestle (㎡)', placeholder: '', isString: true, required: false, multiple: true },
    { key: 'breasting_dolphin', label: 'breasting dolphin (㎡)', placeholder: '', isString: true, required: false, multiple: true },
    { key: 'mooring_dolphin', label: 'mooring dolphin', placeholder: '', isString: true, required: false, multiple: true },
    { key: 'catwalk', label: 'catwalk (㎡)', placeholder: '', isString: true, required: false, multiple: true },
    { key: 'steel_bolder', label: 'steel bolder', placeholder: '', isString: true, required: false, multiple: true },
    { key: 'rubber_fender', label: 'rubber fender', placeholder: '', isString: true, required: false, multiple: true },
    { key: 'skirt_diameter', label: 'skirt diameter (m)', placeholder: '', isString: false, required: false, multiple: false },
    { key: 'chain_table_diameter', label: 'chain table diameter (m)', placeholder: '', isString: false, required: false, multiple: true },
    { key: 'jetty_head', label: 'jetty head (㎡)', placeholder: '', isString: true, required: false, multiple: true },
    { key: 'mooring_post', label: 'mooring post (㎡)', placeholder: '', isString: true, required: false, multiple: true },
    { key: 'outside_diameter', label: 'outside diameter (m)', placeholder: '', isString: false, required: false, multiple: true },
    { key: 'buoy_height', label: 'buoy heigth (m)', placeholder: '', isString: false, required: false, multiple: true },
    { key: 'leg_anchor_chain', label: 'leg anchor chain (inch)', placeholder: '', isString: false, required: false, multiple: true },
  ];
}

export function getDockInfoDict(): { [key: string]: DockInfoConfig } {
  let configs = getDockInfoConfigs();
  return Object.fromEntries(configs.map(c => [c.key, c]));
}
