import Button from '@components/Button'
import openLink from '@components/openLink'
import CustomText from '@components/Text'
import { StyleConstants } from '@utils/styles/constants'
import { useTheme } from '@utils/styles/ThemeManager'
import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ScrollView, TextInput, View } from 'react-native'
import { useGlobalStorage } from '@utils/storage/actions'

// 接受 "neodb"、"/@neodb"、"@neodb@neodb.social" 或完整主页链接，统一成用户名
export const normalizeNeodbName = (input: string) => {
  let value = (input || '').trim()
  if (!value) return ''
  // 完整链接：https://neodb.social/@xxx 或 https://neodb.social/users/xxx
  const linked = value.match(/neodb\.social\/(?:@|users\/)([^/?#\s]+)/i)
  if (linked) return linked[1]
  // @user@instance 形式
  const federated = value.match(/^@([^@\s]+)@/i)
  if (federated) return federated[1]
  return value.replace(/^@/, '').replace(/\/+$/, '')
}

const TabMeNeodb: React.FC = () => {
  const { colors } = useTheme()
  const { t } = useTranslation('screenTabs')

  const [neodb, setNeodb] = useGlobalStorage.string('app.neodb')
  const [draft, setDraft] = useState<string>(neodb || '')
  useEffect(() => {
    setDraft(neodb || '')
  }, [neodb])

  const normalized = normalizeNeodbName(draft)

  return (
    <ScrollView>
      <View
        style={{
          paddingHorizontal: StyleConstants.Spacing.Global.PagePadding,
          paddingTop: StyleConstants.Spacing.L
        }}
      >
        <CustomText fontStyle='S' style={{ color: colors.secondary }}>
          {t('me.stacks.neodb.description')}
        </CustomText>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          placeholder={t('me.stacks.neodb.placeholder')}
          placeholderTextColor={colors.secondary}
          autoCapitalize='none'
          autoCorrect={false}
          keyboardType='url'
          style={{
            color: colors.primaryDefault,
            borderBottomWidth: 1,
            borderBottomColor: colors.backgroundOverlayDefault,
            paddingVertical: StyleConstants.Spacing.S,
            marginTop: StyleConstants.Spacing.M
          }}
        />
        <View style={{ flexDirection: 'row', gap: StyleConstants.Spacing.S, marginTop: StyleConstants.Spacing.M }}>
          <Button
            type='text'
            size='S'
            content={t('me.stacks.neodb.save')}
            disabled={!normalized || normalized === neodb}
            onPress={() => setNeodb(normalized)}
          />
          <Button
            type='text'
            size='S'
            content={t('me.stacks.neodb.open')}
            disabled={!normalized}
            onPress={() =>
              openLink(`https://neodb.social/@${encodeURIComponent(normalized)}/`)
            }
          />
          {neodb ? (
            <Button
              type='text'
              size='S'
              destructive
              content={t('me.stacks.neodb.clear')}
              onPress={() => setNeodb(undefined)}
            />
          ) : null}
        </View>
        {normalized ? (
          <CustomText fontStyle='S' style={{ color: colors.secondary, marginTop: StyleConstants.Spacing.S }}>
            {`https://neodb.social/@${normalized}/`}
          </CustomText>
        ) : null}
      </View>
    </ScrollView>
  )
}

export default TabMeNeodb
