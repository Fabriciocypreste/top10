import { NextResponse } from 'next/server';

// Mock de usuários para demonstração
const users = [
  {
    id: '1',
    username: 'admin',
    password: 'admin123',
    userType: 'admin',
    name: 'Administrador',
    email: 'admin@topifooodvilavelha.com'
  },
  {
    id: '2',
    username: 'colaborador',
    password: 'colab123',
    userType: 'collaborator',
    name: 'Colaborador',
    email: 'colaborador@topifoodvilavelha.com'
  }
];

export async function POST(request) {
  try {
    const { username, password, userType } = await request.json();

    // Validação básica
    if (!username || !password || !userType) {
      return NextResponse.json(
        { message: 'Usuário, senha e tipo são obrigatórios' },
        { status: 400 }
      );
    }

    // Buscar usuário
    const user = users.find(u => 
      u.username === username && 
      u.password === password && 
      u.userType === userType
    );

    if (!user) {
      return NextResponse.json(
        { message: 'Credenciais inválidas' },
        { status: 401 }
      );
    }

    // Gerar token simples (em produção usar JWT)
    const token = Buffer.from(`${user.id}:${user.username}:${Date.now()}`).toString('base64');

    // Remover senha da resposta
    const { password: _, ...userWithoutPassword } = user;

    return NextResponse.json({
      message: 'Login realizado com sucesso',
      token,
      user: userWithoutPassword
    });

  } catch (error) {
    console.error('Erro no login:', error);
    return NextResponse.json(
      { message: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { message: 'Use POST para fazer login' },
    { status: 405 }
  );
}