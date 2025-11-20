import { Link } from 'react-router'
import Background from '../../assets/login-background.png'
import Logo from '../../assets/logo-helpdesk-02.svg'

const Register = () => {
  return (
      <div 
      style={{backgroundImage: `url(${Background})`}}
      className="w-full flex justify-end items-end h-screen bg-cover bg-center"
      >
          <div className='flex flex-col bg-white md:w-3xl w-full h-[96%] md:rounded-tl-xl rounded-tl-xl rounded-tr-xl md:rounded-tr-none justify-center items-center gap-4'>
            <div className='flex flex-row justify-center items-center gap-4 text-[#2E3DA3] font-semibold text-2xl pb-8'>
              <img src={Logo} alt="logo" className='w-10 h-10'/>
              <h1>HelpDesk</h1>
            </div>
            <div className='w-96 md:w-2/3 h-[50%] flex flex-col justify-center pl-8 items-start border-2 border-[#E3E5E8] rounded-xl'>
              <div className='flex flex-col w-[90%] gap-10'>
                <div>
                  <h1 className='font-semibold text-xl'>Crie sua conta</h1>
                  <p className='text-[#535964] font-light text-sm'>Informe seu nome, e-mail e senha</p>
                </div>
                <div className='gap-4 flex flex-col'>
                  <div>
                    <h1 className='text-xs pb-2'>NOME</h1>
                    <input type="text" placeholder='Digite o nome completo' className='border-b border-gray-300 w-full pb-2 focus:outline-none'/>
                  </div>
                  <div>
                    <h1 className='text-xs pb-2'>E-MAIL</h1>
                    <input type="text" placeholder='exemplo@mail.com' className='border-b border-gray-300 w-full pb-2 focus:outline-none'/>
                  </div>
                  <div>
                    <h1 className='text-xs pb-2'>SENHA</h1>
                    <input type="text" placeholder='Digite sua senha' className='border-b border-gray-300 w-full pb-2 focus:outline-none'/>
                  </div>
                </div>
                <button className='bg-[#1E2024] text-white rounded-sm w-full h-10'>Cadastrar</button>
              </div>
            </div>
            <div className='w-96 md:w-2/3 h-[20%] flex flex-col justify-center pl-8 items-start border-2 border-[#E3E5E8] rounded-xl'>
            <div className='flex flex-col w-[90%] gap-6'>
              <div>
                <h1 className='font-semibold text-xl'>Já tem uma conta?</h1>
                <p className='text-[#535964] font-light text-sm'>Entre agora mesmo</p>
              </div>
              <Link to="/helpdesk-webII">
                <button className='bg-[#E3E5E8] text-[#1E2024] rounded-sm w-full h-10 font-semibold'>Acessar conta</button>
              </Link>
            </div>
            </div>
          </div>
      </div>
  )
}

export default Register