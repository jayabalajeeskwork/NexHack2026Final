alter table sensor_readings add column if not exists node_id text not null default 'DRAIN-01';
alter table sensor_readings add column if not exists source text not null default 'MANUAL';
create index if not exists sensor_readings_node_time_idx on sensor_readings (node_id, created_at desc);
