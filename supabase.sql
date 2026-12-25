create table students (
  id    int generated always as identity primary key,
  name  text not null,
  age   int,
  score int default 0
);

alter table students enable row level security;

insert into students (name, age, score) values
  ('Aziz', 19, 85),
  ('Madina', 21, 92),
  ('Sardor', 18, 74);

select * from students;
