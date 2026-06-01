import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'src/data/courses.json');

function getCourses() {
  try {
    if (!fs.existsSync(filePath)) {
      return [];
    }
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error al leer cursos:', error);
    return [];
  }
}

function saveCourses(courses: any[]) {
  try {
    const dirPath = path.dirname(filePath);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
    fs.writeFileSync(filePath, JSON.stringify(courses, null, 2), 'utf8');
  } catch (error) {
    console.error('Error al guardar cursos:', error);
  }
}

export async function GET() {
  const courses = getCourses();
  return NextResponse.json(courses);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { id, nombre, categoria, duracion } = body;

    // Validaciones detalladas
    if (id === undefined || typeof id !== 'number') {
      return NextResponse.json(
        { error: 'El campo "id" es obligatorio y debe ser un número.' },
        { status: 400 }
      );
    }
    if (!nombre || typeof nombre !== 'string' || nombre.trim().length < 3) {
      return NextResponse.json(
        { error: 'El campo "nombre" es obligatorio y debe tener al menos 3 caracteres.' },
        { status: 400 }
      );
    }
    if (!categoria || typeof categoria !== 'string' || categoria.trim().length === 0) {
      return NextResponse.json(
        { error: 'El campo "categoria" es obligatorio y debe ser un texto válido.' },
        { status: 400 }
      );
    }
    if (duracion === undefined || typeof duracion !== 'number' || duracion <= 0) {
      return NextResponse.json(
        { error: 'El campo "duracion" es obligatorio y debe ser un número entero mayor que 0.' },
        { status: 400 }
      );
    }

    const courses = getCourses();

    // Validar si el ID ya existe
    if (courses.some((c: any) => c.id === id)) {
      return NextResponse.json(
        { error: `Ya existe un curso registrado con el ID ${id}.` },
        { status: 400 }
      );
    }

    // Crear el nuevo curso. Si no se envían los campos visuales opcionales, se autogeneran de forma elegante.
    const newCourse = {
      id,
      nombre: nombre.trim(),
      categoria: categoria.trim(),
      duracion,
      descripcion: body.descripcion?.trim() || `Curso enfocado en aprender y dominar ${nombre} aplicando estándares actuales del sector tecnológico.`,
      estado: body.estado || 'Activo' // Por defecto "Activo"
    };

    courses.push(newCourse);
    saveCourses(courses);

    return NextResponse.json(newCourse, { status: 201 });
  } catch (error) {
    console.error('Error en POST /api/courses:', error);
    return NextResponse.json(
      { error: 'Error interno en el servidor al registrar el curso.' },
      { status: 500 }
    );
  }
}
