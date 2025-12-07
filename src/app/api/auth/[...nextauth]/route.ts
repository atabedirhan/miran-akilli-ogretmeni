import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { connectToDatabase } from '@/lib/database'
import User from '@/models/User'
import bcrypt from 'bcryptjs'

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        username: { label: 'Kullanıcı Adı', type: 'text' },
        password: { label: 'Şifre', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) {
          return null
        }

        await connectToDatabase()

        // Sadece Miran giriş yapabilir
        const user = await User.findOne({ username: credentials.username })

        if (!user) {
          // İlk kullanıcıyı otomatik oluştur (sadece Miran)
          if (credentials.username === 'miran') {
            const hashedPassword = await bcrypt.hash(credentials.password, 12)
            const newUser = await User.create({
              name: 'Miran',
              username: 'miran',
              password: hashedPassword,
              grade: 7
            })
            return { id: newUser._id.toString(), name: newUser.name, username: newUser.username }
          }
          return null
        }

        // Şifreyi kontrol et
        const isValid = await bcrypt.compare(credentials.password, user.password)

        if (!isValid) {
          return null
        }

        return { id: user._id.toString(), name: user.name, username: user.username }
      }
    })
  ],
  session: {
    strategy: 'jwt'
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: '/auth/signin'
  }
})

export { handler as GET, handler as POST }