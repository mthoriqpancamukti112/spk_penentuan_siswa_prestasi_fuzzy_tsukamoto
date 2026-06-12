<?php

namespace Database\Seeders;

use App\Models\Evaluation;
use App\Models\Student;
use Faker\Factory as Faker;
use Illuminate\Database\Seeder;

class StudentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create('id_ID');

        for ($i = 1; $i <= 30; $i++) {
            $student = Student::create([
                'nisn' => $faker->unique()->numerify('008#######'),
                'nama' => $faker->firstName().' '.$faker->lastName(),
                'jenis_kelamin' => $faker->randomElement(['L', 'P']),
                'kelas' => 'XII',
                'jurusan' => 'MIPA',
            ]);

            Evaluation::create([
                'student_id' => $student->id,
                'nilai_raport' => $faker->numberBetween(70, 98),
                'kehadiran' => $faker->numberBetween(75, 100),
                'prestasi' => $faker->numberBetween(1, 5),
                'organisasi' => $faker->numberBetween(1, 3),
            ]);
        }
    }
}
