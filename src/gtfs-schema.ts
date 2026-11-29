// GTFS Schedule reference, revised April 27, 2026:
// https://github.com/google/transit/blob/2ce6aa79e3fa7bdbaf19d2a12765cee5b9fdd699/gtfs/spec/en/reference.md

export type GtfsFieldValueType = "text" | "float" | "integer";
export type GtfsFieldRenderer =
  | "text"
  | "url"
  | "route_type"
  | "continuous_pickup"
  | "continuous_drop_off"
  | "color"
  | "agency"
  | "route"
  | "zone"
  | "shape"
  | "service"
  | "trip"
  | "stop";

export interface GtfsFieldDescription {
  type: GtfsFieldValueType;
  renderer: GtfsFieldRenderer;
  implicitDefault?: number;
  enumRange?: readonly [number, number];
}

const text = { type: "text", renderer: "text" } as const satisfies GtfsFieldDescription;
const textUrl = { type: "text", renderer: "url" } as const satisfies GtfsFieldDescription;
const integer = { type: "integer", renderer: "text" } as const satisfies GtfsFieldDescription;
const float = { type: "float", renderer: "text" } as const satisfies GtfsFieldDescription;
const agency = { type: "text", renderer: "agency" } as const satisfies GtfsFieldDescription;
const route = { type: "text", renderer: "route" } as const satisfies GtfsFieldDescription;
const zone = { type: "text", renderer: "zone" } as const satisfies GtfsFieldDescription;
const shape = { type: "text", renderer: "shape" } as const satisfies GtfsFieldDescription;
const service = { type: "text", renderer: "service" } as const satisfies GtfsFieldDescription;
const trip = { type: "text", renderer: "trip" } as const satisfies GtfsFieldDescription;
const stop = { type: "text", renderer: "stop" } as const satisfies GtfsFieldDescription;
const routeType = { type: "integer", renderer: "route_type", enumRange: [0, 12] } as const satisfies GtfsFieldDescription;
const routeColor = { type: "text", renderer: "color" } as const satisfies GtfsFieldDescription;
const binaryInteger = { type: "integer", renderer: "text", enumRange: [0, 1] } as const satisfies GtfsFieldDescription;
const cemvSupportInteger = { type: "integer", renderer: "text", implicitDefault: 0, enumRange: [0, 2] } as const satisfies GtfsFieldDescription;
const wheelchairBoardingInteger = { type: "integer", renderer: "text", implicitDefault: 0, enumRange: [0, 2] } as const satisfies GtfsFieldDescription;
const stopAccessInteger = { type: "integer", renderer: "text", implicitDefault: 0, enumRange: [0, 2] } as const satisfies GtfsFieldDescription;
const tripWheelchairAccessibleInteger = { type: "integer", renderer: "text", implicitDefault: 0, enumRange: [0, 2] } as const satisfies GtfsFieldDescription;
const tripBikesAllowedInteger = { type: "integer", renderer: "text", implicitDefault: 0, enumRange: [0, 2] } as const satisfies GtfsFieldDescription;
const tripCarsAllowedInteger = { type: "integer", renderer: "text", implicitDefault: 0, enumRange: [0, 2] } as const satisfies GtfsFieldDescription;
const continuousServiceInteger = { type: "integer", renderer: "text", enumRange: [0, 3] } as const satisfies GtfsFieldDescription;
const fareMediaTypeInteger = { type: "integer", renderer: "text", enumRange: [0, 4] } as const satisfies GtfsFieldDescription;
const calendarExceptionTypeInteger = { type: "integer", renderer: "text", enumRange: [1, 2] } as const satisfies GtfsFieldDescription;
const transferTypeInteger = { type: "integer", renderer: "text", enumRange: [0, 5] } as const satisfies GtfsFieldDescription;
const pathwayModeInteger = { type: "integer", renderer: "text", enumRange: [1, 7] } as const satisfies GtfsFieldDescription;
const priorNoticeDayInteger = { type: "integer", renderer: "text", enumRange: [0, 7] } as const satisfies GtfsFieldDescription;
const continuousPickup = { ...continuousServiceInteger, renderer: "continuous_pickup", implicitDefault: 1 } as const satisfies GtfsFieldDescription;
const continuousDropOff = { ...continuousServiceInteger, renderer: "continuous_drop_off", implicitDefault: 1 } as const satisfies GtfsFieldDescription;
const implicitZeroInteger = { type: "integer", renderer: "text", implicitDefault: 0 } as const satisfies GtfsFieldDescription;
const defaultUnknownBinaryInteger = { ...binaryInteger, implicitDefault: 0 } as const satisfies GtfsFieldDescription;
const defaultTimepointInteger = { ...binaryInteger, implicitDefault: 1 } as const satisfies GtfsFieldDescription;

export const gtfsFieldDescriptions = {
  "agency.txt": {
    agency_id: text,
    agency_name: text,
    agency_url: textUrl,
    agency_timezone: text,
    agency_lang: text,
    agency_phone: text,
    agency_fare_url: textUrl,
    agency_email: text,
    cemv_support: cemvSupportInteger,
  },
  "stops.txt": {
    stop_id: stop,
    stop_code: text,
    stop_name: text,
    tts_stop_name: text,
    stop_desc: text,
    stop_lat: float,
    stop_lon: float,
    zone_id: text,
    stop_url: textUrl,
    location_type: { type: "integer", renderer: "text", implicitDefault: 0, enumRange: [0, 4] },
    parent_station: text,
    stop_timezone: text,
    wheelchair_boarding: wheelchairBoardingInteger,
    level_id: text,
    platform_code: text,
    stop_access: stopAccessInteger,
  },
  "routes.txt": {
    route_id: route,
    agency_id: agency,
    route_short_name: text,
    route_long_name: text,
    route_desc: text,
    route_type: routeType,
    route_url: textUrl,
    route_color: routeColor,
    route_text_color: routeColor,
    route_sort_order: integer,
    continuous_pickup: continuousPickup,
    continuous_drop_off: continuousDropOff,
    network_id: text,
    cemv_support: cemvSupportInteger,
  },
  "trips.txt": {
    route_id: route,
    service_id: service,
    trip_id: trip,
    trip_headsign: text,
    trip_short_name: text,
    direction_id: defaultUnknownBinaryInteger,
    block_id: text,
    shape_id: shape,
    wheelchair_accessible: tripWheelchairAccessibleInteger,
    bikes_allowed: tripBikesAllowedInteger,
    cars_allowed: tripCarsAllowedInteger,
    safe_duration_factor: float,
    safe_duration_offset: integer,
  },
  "stop_times.txt": {
    trip_id: trip,
    arrival_time: text,
    departure_time: text,
    stop_id: stop,
    location_group_id: text,
    location_id: text,
    stop_sequence: integer,
    stop_headsign: text,
    start_pickup_drop_off_window: text,
    end_pickup_drop_off_window: text,
    pickup_type: continuousServiceInteger,
    drop_off_type: continuousServiceInteger,
    continuous_pickup: continuousPickup,
    continuous_drop_off: continuousDropOff,
    shape_dist_traveled: float,
    timepoint: defaultTimepointInteger,
    pickup_booking_rule_id: text,
    drop_off_booking_rule_id: text,
  },
  "calendar.txt": {
    service_id: service,
    monday: binaryInteger,
    tuesday: binaryInteger,
    wednesday: binaryInteger,
    thursday: binaryInteger,
    friday: binaryInteger,
    saturday: binaryInteger,
    sunday: binaryInteger,
    start_date: text,
    end_date: text,
  },
  "calendar_dates.txt": {
    service_id: service,
    date: text,
    exception_type: calendarExceptionTypeInteger,
  },
  "fare_attributes.txt": {
    fare_id: text,
    price: float,
    currency_type: text,
    payment_method: binaryInteger,
    transfers: { type: "integer", renderer: "text", enumRange: [0, 2] },
    agency_id: agency,
    transfer_duration: integer,
  },
  "fare_rules.txt": {
    fare_id: text,
    route_id: route,
    origin_id: zone,
    destination_id: zone,
    contains_id: zone,
  },
  "timeframes.txt": {
    timeframe_group_id: text,
    start_time: text,
    end_time: text,
    service_id: service,
  },
  "rider_categories.txt": {
    rider_category_id: text,
    rider_category_name: text,
    is_default_fare_category: defaultUnknownBinaryInteger,
    eligibility_url: textUrl,
  },
  "fare_media.txt": {
    fare_media_id: text,
    fare_media_name: text,
    fare_media_type: fareMediaTypeInteger,
  },
  "fare_products.txt": {
    fare_product_id: text,
    fare_product_name: text,
    rider_category_id: text,
    fare_media_id: text,
    amount: float,
    currency: text,
  },
  "fare_leg_rules.txt": {
    leg_group_id: text,
    network_id: text,
    from_area_id: text,
    to_area_id: text,
    from_timeframe_group_id: text,
    to_timeframe_group_id: text,
    fare_product_id: text,
    rule_priority: implicitZeroInteger,
  },
  "fare_leg_join_rules.txt": {
    from_network_id: text,
    to_network_id: text,
    from_stop_id: stop,
    to_stop_id: stop,
  },
  "fare_transfer_rules.txt": {
    from_leg_group_id: text,
    to_leg_group_id: text,
    transfer_count: integer,
    duration_limit: integer,
    duration_limit_type: binaryInteger,
    fare_transfer_type: { type: "integer", renderer: "text", enumRange: [0, 2] },
    fare_product_id: text,
  },
  "areas.txt": {
    area_id: text,
    area_name: text,
  },
  "stop_areas.txt": {
    area_id: text,
    stop_id: stop,
  },
  "networks.txt": {
    network_id: text,
    network_name: text,
  },
  "route_networks.txt": {
    network_id: text,
    route_id: route,
  },
  "shapes.txt": {
    shape_id: shape,
    shape_pt_lat: float,
    shape_pt_lon: float,
    shape_pt_sequence: integer,
    shape_dist_traveled: float,
  },
  "frequencies.txt": {
    trip_id: trip,
    start_time: text,
    end_time: text,
    headway_secs: integer,
    exact_times: binaryInteger,
  },
  "transfers.txt": {
    from_stop_id: stop,
    to_stop_id: stop,
    from_route_id: route,
    to_route_id: route,
    from_trip_id: trip,
    to_trip_id: trip,
    transfer_type: transferTypeInteger,
    min_transfer_time: integer,
  },
  "pathways.txt": {
    pathway_id: text,
    from_stop_id: stop,
    to_stop_id: stop,
    pathway_mode: pathwayModeInteger,
    is_bidirectional: binaryInteger,
    length: float,
    traversal_time: float,
    stair_count: integer,
    max_slope: float,
    min_width: float,
    signposted_as: text,
    reversed_signposted_as: text,
  },
  "levels.txt": {
    level_id: text,
    level_index: float,
    level_name: text,
  },
  "location_groups.txt": {
    location_group_id: text,
    location_group_name: text,
  },
  "location_group_stops.txt": {
    location_group_id: text,
    stop_id: stop,
  },
  "booking_rules.txt": {
    booking_rule_id: text,
    booking_type: { type: "integer", renderer: "text", enumRange: [0, 2] },
    prior_notice_duration_min: text,
    prior_notice_duration_max: text,
    prior_notice_last_day: priorNoticeDayInteger,
    prior_notice_last_time: text,
    prior_notice_start_day: priorNoticeDayInteger,
    prior_notice_start_time: text,
    prior_notice_service_id: service,
    message: text,
    pickup_message: text,
    drop_off_message: text,
    phone_number: text,
    info_url: textUrl,
    booking_url: textUrl,
  },
  "translations.txt": {
    table_name: text,
    field_name: text,
    language: text,
    translation: text,
    record_id: text,
    record_sub_id: text,
    field_value: text,
  },
  "feed_info.txt": {
    feed_publisher_name: text,
    feed_publisher_url: textUrl,
    feed_lang: text,
    default_lang: text,
    feed_start_date: text,
    feed_end_date: text,
    feed_version: text,
    feed_contact_email: text,
    feed_contact_url: textUrl,
  },
  "attributions.txt": {
    attribution_id: text,
    agency_id: agency,
    route_id: route,
    trip_id: trip,
    organization_name: text,
    is_producer: binaryInteger,
    is_operator: binaryInteger,
    is_authority: binaryInteger,
    attribution_url: textUrl,
    attribution_email: text,
    attribution_phone: text,
  },
} as const;

export type GtfsTableName = keyof typeof gtfsFieldDescriptions;

export const gtfsFields = Object.fromEntries(
  (Object.entries(gtfsFieldDescriptions) as [
    GtfsTableName,
    Record<string, GtfsFieldDescription>,
  ][]).map(([tableName, fields]) => [tableName, Object.keys(fields)]),
) as {
  [Table in GtfsTableName]: (keyof (typeof gtfsFieldDescriptions)[Table])[];
};

export const gtfsColumnDescriptions = gtfsFieldDescriptions;

export function getGtfsFieldDescription(
  tableName: GtfsTableName,
  fieldName: string,
): GtfsFieldDescription | undefined {
  return (gtfsFieldDescriptions[tableName] as Readonly<Record<string, GtfsFieldDescription>>)[fieldName];
}

export const getGtfsColumnDescription = getGtfsFieldDescription;

type GtfsFieldValue<Table, Field extends keyof Table & string> =
  Table[Field] extends GtfsFieldDescription
    ? Table[Field]["type"] extends "text" ? string | null : number | null
    : string | null;

export type GtfsFields<Name extends GtfsTableName> = {
  [Field in keyof (typeof gtfsFieldDescriptions)[Name] & string]:
    GtfsFieldValue<(typeof gtfsFieldDescriptions)[Name], Field>;
};
